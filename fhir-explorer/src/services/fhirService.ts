import axios, { AxiosInstance } from 'axios';

const FHIR_BASE_URL = 'https://hapi.fhir.org/baseR4';

class FHIRService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: FHIR_BASE_URL,
      headers: {
        'Accept': 'application/fhir+json',
        'Content-Type': 'application/fhir+json',
      },
    });
  }

  // Get a list of patients
  async getPatients(count: number = 10) {
    try {
      const response = await this.client.get('/Patient', {
        params: { _count: count },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching patients:', error);
      throw error;
    }
  }

  // Search for resources by type
  async searchResource(resourceType: string, params?: Record<string, any>) {
    try {
      const response = await this.client.get(`/${resourceType}`, {
        params: { _count: 10, ...params },
      });
      return response.data;
    } catch (error) {
      console.error(`Error searching ${resourceType}:`, error);
      throw error;
    }
  }

  // Get a specific resource by ID
  async getResourceById(resourceType: string, id: string) {
    try {
      const response = await this.client.get(`/${resourceType}/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching ${resourceType} with id ${id}:`, error);
      throw error;
    }
  }

  // Get observations for a patient
  async getObservations(patientId: string, count: number = 10) {
    try {
      const response = await this.client.get('/Observation', {
        params: {
          patient: patientId,
          _count: count,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching observations:', error);
      throw error;
    }
  }

  // Get medications for a patient
  async getMedications(patientId: string, count: number = 10) {
    try {
      const response = await this.client.get('/MedicationRequest', {
        params: {
          patient: patientId,
          _count: count,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching medications:', error);
      throw error;
    }
  }

  // Get conditions for a patient
  async getConditions(patientId: string, count: number = 10) {
    try {
      const response = await this.client.get('/Condition', {
        params: {
          patient: patientId,
          _count: count,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching conditions:', error);
      throw error;
    }
  }
}

const fhirService = new FHIRService();
export default fhirService;
