import React from 'react';
import './ResourceViewer.css';

interface ResourceViewerProps {
  resource: any;
  onClose: () => void;
}

const ResourceViewer: React.FC<ResourceViewerProps> = ({ resource, onClose }) => {
  return (
    <div className="resource-viewer-overlay" onClick={onClose}>
      <div className="resource-viewer-modal" onClick={(e) => e.stopPropagation()}>
        <div className="resource-viewer-header">
          <h2>{resource.resourceType} Details</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>
        <div className="resource-viewer-content">
          <pre>{JSON.stringify(resource, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
};

export default ResourceViewer;
