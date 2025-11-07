import styled from 'styled-components';
import SearchIcon from '@mui/icons-material/Search';
import { SearchComponentProps } from '../../../../interfaces/search.interface';
import { Space } from '../../../../constants/size';

const SearchDiv = styled.div`
  background-color: #1f2128;
  width: 600px;
  border-radius: 24px;
  padding: ${Space.s} ${Space.base};
  align-items: center;
  display: flex;
  flex-direction: row;
  gap: ${Space.s};
`;

const SearchIconDiv = styled.div``;

const SearchTextDiv = styled.input`
  background-color: #1f2128;
  color: white;
  flex: 1 1 200px;
  &:hover {
    background-color: #1f2128;
  }
  &:focus-visible {
    outline: none;
  }
`;

const SearchComponent = ({ value = '', onChange }: SearchComponentProps) => {
  return (
    <SearchDiv>
      <SearchIconDiv>
        <SearchIcon />
      </SearchIconDiv>
      <SearchTextDiv 
        placeholder='Search'
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </SearchDiv>
  );
};

export default SearchComponent;