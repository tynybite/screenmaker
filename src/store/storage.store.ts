import { Frame } from './frames.store';
import { v4 as uuid } from 'uuid';

export interface ProjectMetadata {
  id: string;
  name: string;
  lastModified: number;
  thumbnail?: string; // Optional preview
}

export interface ProjectData {
  metadata: ProjectMetadata;
  frames: Frame[];
}

const STORAGE_PREFIX = 'screenmaker_project_';
const METADATA_KEY = 'screenmaker_projects_list';

export class StorageService {
  // Save a project
  static saveProject(data: ProjectData): void {
    try {
      // 1. Save the full project data
      localStorage.setItem(`${STORAGE_PREFIX}${data.metadata.id}`, JSON.stringify(data));
      
      // 2. Update the metadata list
      const projects = this.listProjects();
      const existingIndex = projects.findIndex(p => p.id === data.metadata.id);
      
      if (existingIndex >= 0) {
        projects[existingIndex] = data.metadata;
      } else {
        projects.unshift(data.metadata);
      }
      
      localStorage.setItem(METADATA_KEY, JSON.stringify(projects));
      console.log(`Saved project: ${data.metadata.name} (${data.metadata.id})`);
    } catch (error) {
      console.error('Failed to save project:', error);
      // Handle quota exceeded error potentially
    }
  }

  // Load a project by ID
  static loadProject(id: string): ProjectData | null {
    try {
      const json = localStorage.getItem(`${STORAGE_PREFIX}${id}`);
      if (!json) return null;
      return JSON.parse(json);
    } catch (error) {
      console.error('Failed to load project:', error);
      return null;
    }
  }

  // List all projects (metadata only)
  static listProjects(): ProjectMetadata[] {
    try {
      const json = localStorage.getItem(METADATA_KEY);
      if (!json) return [];
      return JSON.parse(json).sort((a: ProjectMetadata, b: ProjectMetadata) => b.lastModified - a.lastModified);
    } catch (error) {
       console.error('Failed to list projects:', error);
       return [];
    }
  }

  // Delete a project
  static deleteProject(id: string): void {
    try {
      localStorage.removeItem(`${STORAGE_PREFIX}${id}`);
      
      const projects = this.listProjects().filter(p => p.id !== id);
      localStorage.setItem(METADATA_KEY, JSON.stringify(projects));
    } catch (error) {
      console.error('Failed to delete project:', error);
    }
  }

  // Create new project structure
  static createNewProject(name: string = 'Untitled Project'): ProjectData {
    return {
      metadata: {
        id: uuid(),
        name,
        lastModified: Date.now(),
      },
      frames: [] // Will be filled with default frames
    };
  }
}
