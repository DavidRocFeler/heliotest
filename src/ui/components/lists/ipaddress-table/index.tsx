import React, { useMemo } from 'react';
import { DataGrid, GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import ServerCell from './server-cell';
import ManageCell from './manage-cell';
import { TrafficTableContainer } from './styled';
import { StatusType } from '../../../../types/status.module';
import StatusContext from '../../common/status';
import { IPAddressesTableProps, Server } from '../../../../interfaces/ipaddresses.interface';
import { mockIPAddressesData } from '../../../../mock/ipaddresses.mock';


const columnsMin: GridColDef<Server>[] = [
  { field: 'ipaddress', headerName: 'IP Address', width: 100, flex: 1 },
  { field: 'location', headerName: 'Location', width: 70, flex: 1 },
  { field: 'dateAllocated', headerName: 'Date Allocated', width: 110, flex: 1 },
  {
    field: 'status',
    headerName: 'Status',
    width: 70,
    renderCell: (params: GridRenderCellParams<Server>) => (
      <StatusContext
        status={params.value as StatusType}
        label={
          params.value === StatusType.assigned
            ? 'Assigned'
            : params.value === StatusType.unassigned
            ? 'Unassigned'
            : params.value === StatusType.provisioning
            ? 'Provisioning...'
            : params.value === StatusType.error
            ? 'Failed'
            : 'Failed'
        }
      />
    ),
    flex: 1,
  },
  {
    field: 'assignedTo',
    headerName: 'Assigned To',
    width: 100,
    renderCell: (params: GridRenderCellParams<Server>) => {
      return (
        <ServerCell
          serverAddress={params.value.serverAddress as string}
          serverType={params.value.serverType as string}
        />
      );
    },
    flex: 1,
  },
  {
    field: 'manage',
    headerName: 'Actions',
    width: 110,
    flex: 1,
    renderCell: (params: GridRenderCellParams<Server>) => (
      <ManageCell status={params.value as boolean} />
    ),
  },
];

const IPAddressesTable = ({ searchFilter = '' }: IPAddressesTableProps) => {
  const filteredRows = useMemo(() => {
    if (!searchFilter) return mockIPAddressesData;
    
    const searchLower = searchFilter.toLowerCase();
    
    return mockIPAddressesData.filter((row) => 
      row.ipaddress.toLowerCase().includes(searchLower)
    );
  }, [searchFilter]);

  return (
    <TrafficTableContainer>
      <div style={{ height: '100%', width: '100%' }}>
        {/* @ts-ignore */}
        <DataGrid rows={filteredRows} columns={columnsMin} />
      </div>
    </TrafficTableContainer>
  );
};

export default IPAddressesTable;