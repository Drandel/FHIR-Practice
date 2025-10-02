import React, { useState } from 'react';
import './App.css';
import SearchPanel from './components/SearchPanel';
import ResourceList from './components/ResourceList';
import ResourceViewer from './components/ResourceViewer';
import fhirService from './services/fhirService';
import { FHIRBundle } from './types/fhir';

function App() {
  const [bundle, setBundle] = useState<FHIRBundle | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedResource, setSelectedResource] = useState<any>(null);

  const handleSearch = async (resourceType: string, searchParams: Record<string, string>) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fhirService.searchResource(resourceType, searchParams);
      setBundle(result);
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching data');
      setBundle(null);
    } finally {
      setLoading(false);
    }
  };

  const handleResourceClick = (resource: any) => {
    setSelectedResource(resource);
  };

  const handleCloseViewer = () => {
    setSelectedResource(null);
  };

  return (
    <div className="App">
      <div className="container">
        <SearchPanel onSearch={handleSearch} loading={loading} />
        <ResourceList
          bundle={bundle}
          loading={loading}
          error={error}
          onResourceClick={handleResourceClick}
        />
        {selectedResource && (
          <ResourceViewer resource={selectedResource} onClose={handleCloseViewer} />
        )}
      </div>
    </div>
  );
}

export default App;
