import { StatusType } from '../types/status.module';

export interface Server {
  id: number;
  ipaddress: string;
  location: string;
  dateAllocated: string;
  status: StatusType;
  assignedTo: {
    serverAddress: string;
    serverType: string;
  };
  manage: boolean;
}

export interface IPAddressesTableProps {
  searchFilter?: string;
}