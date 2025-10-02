import React, { useState } from 'react';
import './SearchPanel.css';

interface SearchPanelProps {
  onSearch: (resourceType: string, searchParams: Record<string, string>) => void;
  loading: boolean;
}

const RESOURCE_TYPES = [
  'Patient',
  'Observation',
  'Condition',
  'MedicationRequest',
  'Procedure',
  'Encounter',
  'AllergyIntolerance',
  'DiagnosticReport',
  'Immunization',
];

const SearchPanel: React.FC<SearchPanelProps> = ({ onSearch, loading }) => {
  const [resourceType, setResourceType] = useState('Patient');
  const [searchParam, setSearchParam] = useState('');
  const [searchValue, setSearchValue] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params: Record<string, string> = {};
    if (searchParam && searchValue) {
      params[searchParam] = searchValue;
    }
    onSearch(resourceType, params);
  };

  const getSearchParamsForResource = (type: string): string[] => {
    switch (type) {
      case 'Patient':
        return ['name', 'family', 'given', 'gender', 'birthdate', 'identifier'];
      case 'Observation':
        return ['patient', 'code', 'date', 'category'];
      case 'Condition':
        return ['patient', 'code', 'clinical-status'];
      case 'MedicationRequest':
        return ['patient', 'medication', 'status'];
      case 'Procedure':
        return ['patient', 'code', 'date'];
      case 'Encounter':
        return ['patient', 'date', 'status', 'class'];
      default:
        return ['patient', 'date'];
    }
  };

  return (
    <div className="search-panel">
      <h2>FHIR Resource Explorer</h2>
      <form onSubmit={handleSearch}>
        <div className="form-group">
          <label htmlFor="resourceType">Resource Type:</label>
          <select
            id="resourceType"
            value={resourceType}
            onChange={(e) => {
              setResourceType(e.target.value);
              setSearchParam('');
              setSearchValue('');
            }}
            disabled={loading}
          >
            {RESOURCE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="searchParam">Search Parameter (optional):</label>
          <select
            id="searchParam"
            value={searchParam}
            onChange={(e) => setSearchParam(e.target.value)}
            disabled={loading}
          >
            <option value="">-- None --</option>
            {getSearchParamsForResource(resourceType).map((param) => (
              <option key={param} value={param}>
                {param}
              </option>
            ))}
          </select>
        </div>

        {searchParam && (
          <div className="form-group">
            <label htmlFor="searchValue">Search Value:</label>
            <input
              type="text"
              id="searchValue"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder={`Enter ${searchParam} value...`}
              disabled={loading}
            />
          </div>
        )}

        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>
    </div>
  );
};

export default SearchPanel;
