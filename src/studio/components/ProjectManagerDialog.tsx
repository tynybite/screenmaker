import React, { useEffect, useState } from 'react';
import { X, FolderOpen, Plus, Trash2, FileText, Clock } from 'lucide-react';
import { StorageService, ProjectMetadata } from '@/store/storage.store';
import { useFramesStore } from '@/store';
import { ConfirmDialog } from './ConfirmDialog';

interface ProjectManagerDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectManagerDialog: React.FC<ProjectManagerDialogProps> = ({ isOpen, onClose }) => {
  const [projects, setProjects] = useState<ProjectMetadata[]>([]);
  const [projectToDelete, setProjectToDelete] = useState<string | null>(null);
  const { loadProject, createNewProject, projectId } = useFramesStore();

  // Load list on open
  useEffect(() => {
    if (isOpen) {
      setProjects(StorageService.listProjects());
    }
  }, [isOpen]);

  const handleOpen = (id: string) => {
    const data = StorageService.loadProject(id);
    if (data) {
      loadProject(data);
      onClose();
    }
  };

  const handleDeleteClick = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setProjectToDelete(id);
  };

  const confirmDelete = () => {
    if (projectToDelete) {
      StorageService.deleteProject(projectToDelete);
      setProjects(StorageService.listProjects());
      setProjectToDelete(null);
    }
  };

  const handleCreateNew = () => {
    createNewProject();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-[#0a0a0a] border border-[#262626] rounded-2xl shadow-2xl flex flex-col max-h-[80vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#262626]">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-indigo-500" />
            My Projects
          </h2>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-[#262626] rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Project List */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-2 gap-4">
          {/* Create New Card */}
          <button
            onClick={handleCreateNew}
            className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-[#262626] rounded-xl hover:border-indigo-500/50 hover:bg-[#111] transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-[#1a1a1a] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Plus className="w-6 h-6 text-indigo-500" />
            </div>
            <span className="font-medium text-gray-300">Create New Project</span>
          </button>

          {/* Project List */}
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => handleOpen(project.id)}
              className={`
                relative flex flex-col p-4 bg-[#141414] border rounded-xl cursor-pointer transition-all group
                ${projectId === project.id 
                  ? 'border-indigo-500/50 shadow-[0_0_20px_rgba(99,102,241,0.1)]' 
                  : 'border-[#262626] hover:border-gray-600'
                }
              `}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-gray-400" />
                </div>
                {projectId === project.id && (
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-500/20 text-indigo-400 rounded-full border border-indigo-500/20">
                    ACTIVE
                  </span>
                )}
              </div>
              
              <h3 className="font-semibold text-white mb-1 truncate pr-8">{project.name}</h3>
              
              <div className="flex items-center text-xs text-gray-500 mt-auto">
                <Clock className="w-3 h-3 mr-1" />
                {new Date(project.lastModified).toLocaleDateString()}
              </div>

              {/* Delete Button */}
              <button
                onClick={(e) => handleDeleteClick(e, project.id)}
                className="absolute top-3 right-3 p-2 text-gray-600 hover:text-red-400 hover:bg-red-400/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                title="Delete Project"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <ConfirmDialog
        isOpen={!!projectToDelete}
        title="Delete Project?"
        description="This will permanently delete this project and all its saved data. This action cannot be undone."
        confirmText="Delete Project"
        variant="danger"
        onConfirm={confirmDelete}
        onCancel={() => setProjectToDelete(null)}
      />
    </div>
  );
};
