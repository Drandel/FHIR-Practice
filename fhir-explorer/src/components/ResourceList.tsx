import React from 'react';
import { FHIRBundle } from '../types/fhir';
import './ResourceList.css';

interface ResourceListProps {
  bundle: FHIRBundle | null;
  loading: boolean;
  error: string | null;
  onResourceClick: (resource: any) => void;
}

const ResourceList: React.FC<ResourceListProps> = ({ bundle, loading, error, onResourceClick }) => {
  if (loading) {
    return <div className="loading">Loading FHIR resources...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  if (!bundle || !bundle.entry || bundle.entry.length === 0) {
    return <div className="no-data">No resources found</div>;
  }

  const getResourceSummary = (resource: any) => {
    if (!resource) return 'Unknown Resource';

    switch (resource.resourceType) {
      case 'Patient':
        const name = resource.name?.[0];
        const displayName = name
          ? `${name.given?.join(' ') || ''} ${name.family || ''}`.trim()
          : 'Unknown Name';
        return `${displayName} (${resource.gender || 'unknown'}, ${resource.birthDate || 'unknown DOB'})`;

      case 'Observation':
        const code = resource.code?.coding?.[0]?.display || resource.code?.text || 'Unknown observation';
        const value = resource.valueQuantity
          ? `${resource.valueQuantity.value} ${resource.valueQuantity.unit}`
          : resource.valueString || resource.valueCodeableConcept?.text || 'N/A';
        return `${code}: ${value}`;

      case 'Condition':
        return resource.code?.coding?.[0]?.display || resource.code?.text || 'Unknown condition';

      case 'MedicationRequest':
        return resource.medicationCodeableConcept?.coding?.[0]?.display ||
               resource.medicationCodeableConcept?.text || 'Unknown medication';

      default:
        return `${resource.resourceType} (ID: ${resource.id || 'unknown'})`;
    }
  };

  return (
    <div className="resource-list">
      <div className="resource-list-header">
        <h3>Results ({bundle.total || bundle.entry.length} resources)</h3>
      </div>
      <div className="resource-list-items">
        {bundle.entry.map((entry, index) => (
          <div
            key={index}
            className="resource-item"
            onClick={() => onResourceClick(entry.resource)}
          >
            <div className="resource-type">{entry.resource?.resourceType}</div>
            <div className="resource-id">ID: {entry.resource?.id || 'N/A'}</div>
            <div className="resource-summary">{getResourceSummary(entry.resource)}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResourceList;
