"""Render SmartLingo clients from prepared profiles. Adapted from SmartFlow-Sandbox e4e066d."""

import argparse
import json
from pathlib import Path
import re
import tomllib

ROOT = Path(__file__).resolve().parents[1]
READ_ONLY_ROLES = {"lesson-tester", "workspace-tester", "change-reviewer"}
ROLES = READ_ONLY_ROLES | {"api-builder", "domain-builder", "ui-builder", "curriculum-author", "visual-asset-maker", "tdd-engineer"}
# Claude ignores a hook that fails with any code except 2, so turn every failure into a refusal.
COMMAND_GUARD = {"PreToolUse": [{"matcher": "Bash", "hooks": [{
    "type": "command", "command": 'python "$CLAUDE_PROJECT_DIR/tools/review_git.py" || exit 2'}]}]}
SLUG = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")


def quote(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))


def role_files(name, description, body, slug):
    """Use the same role text everywhere. Only builders and test authors can edit."""
    if not SLUG.fullmatch(name):
        raise ValueError(f"Invalid role name: {name}")
    builder = name in {"ui-builder", "domain-builder", "api-builder"}
    writer = name not in READ_ONLY_ROLES
    claude = dict(tools="Read, Glob, Grep, Bash", hooks=COMMAND_GUARD)
    antigravity = dict(subagent=True, mainAgent=False)
    if writer:
        claude = dict(tools="Read, Edit, Write, Bash, Glob, Grep")
        antigravity["tools"] = ["read_file", "edit_file", "write_file", "run_command"]
        if builder:
            claude["tools"] += ", WebFetch, WebSearch"
            antigravity["tools"].extend(["manage_task", "search_web"])
    else:
        antigravity.update(excludeDefaultComponents=True, tools=[
            "read_file", "grep_search", "find_by_name", "list_dir", "send_message"])

    clients = {
        f".agents/plugins/{slug}": antigravity,
        ".claude": claude,
    }
    for directory, fields in clients.items():
        metadata = dict(name=name, description=description, **fields)
        header = "\n".join(f"{key}: {quote(value)}" for key, value in metadata.items())
        yield f"{directory}/agents/{name}.md", f"---\n{header}\n---\n\n{body}\n"


def codex_path(role):
    folder = 'read-only' if role in READ_ONLY_ROLES else 'agents'
    return f'.codex/{folder}/{role}.toml'


def role_outputs():
    for name in sorted(ROLES):
        path = codex_path(name)
        text = (ROOT / 'tooling' / path[1:]).read_text(encoding='utf-8')
        role = tomllib.loads(text)
        if role.get('name') != name or set(role) != {'name', 'description', 'developer_instructions'}:
            raise ValueError(f'Invalid role: {path}')
        yield path, text
        yield from role_files(name, role['description'], role['developer_instructions'].strip(), 'smartlingo')


def check_roles(write=False):
    expected = dict(role_outputs())
    for pattern in ('.codex/agents/**/*.toml', '.codex/read-only/**/*.toml',
                    '.agents/plugins/*/agents/**/*.md', '.claude/agents/**/*.md'):
        for path in ROOT.glob(pattern):
            if path.relative_to(ROOT).as_posix() not in expected:
                raise ValueError(f'Unexpected role: {path}')
    for path, text in expected.items():
        sync(ROOT / path, text, write)


def sync(path, text, write):
    if path.resolve() != path or (path.exists() and path.stat().st_nlink > 1):
        raise ValueError(f'Redirected output: {path}')
    if path.exists() and path.read_text(encoding='utf-8') == text:
        return
    if not write:
        raise ValueError(f'Missing or stale file: {path}')
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding='utf-8', newline='\n')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='Refresh tracked client files')
    args = parser.parse_args()
    check_roles(args.write)
    for source in (ROOT / 'tooling/agents/skills').glob('sll-*/**/*.md'):
        for client in ('.agents', '.claude'):
            sync(ROOT / client / 'skills' / source.relative_to(ROOT / 'tooling/agents/skills'),
                 source.read_text(encoding='utf-8'), args.write)
