import { Server } from '../interfaces/ipaddresses.interface';
import { StatusType } from '../types/status.module';

export const ipAddresses = [
  "192.168.1.1",
  "10.0.0.1",
  "172.16.0.1",
  "192.168.0.101",
  "10.0.0.255",
  "172.16.254.1"
];

export const mockIPAddressesData: Server[] = ipAddresses.map((ip, index) => ({
  id: index + 1,
  ipaddress: ip,
  location: 'Phoenix',
  dateAllocated: '17 Oct, 2022',
  status: index % 3 === 0 ? StatusType.provisioning : 
          index % 3 === 1 ? StatusType.assigned : 
          StatusType.error,
  assignedTo: {
    serverAddress: ip,
    serverType: 'd1.c1.large',
  },
  manage: true,
}));