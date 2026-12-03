import type { ExpansionUnit } from './types';
import { serviceComplaints } from './b1/service-complaints';
import { neighbourhoodProjects } from './b1/neighbourhood-projects';

export const b1Expansion: ExpansionUnit[] = [serviceComplaints, neighbourhoodProjects];
