import React, { useState } from 'react';
import { Folder, FileText, Download, FileCode, FileSpreadsheet, Plus, ExternalLink, HardDrive } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import Button from '../components/ui/Button';

const initialMaterials = {
  folders: [
    { id: 1, name: "Lecture Slides", itemsCount: 8, color: "text-blue-500 bg-blue-50 dark:bg-blue-900/20" },
    { id: 2, name: "Cheat Sheets & Guides", itemsCount: 4, color: "text-purple-500 bg-purple-50 dark:bg-purple-900/20" },
    { id: 3, name: "Sample Code Templates", itemsCount: 12, color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20" },
    { id: 4, name: "Syllabi & Rubrics", itemsCount: 3, color: "text-amber-500 bg-amber-50 dark:bg-amber-900/20" }
  ],
  files: [
    { id: 1, name: "Web_Development_Syllabus_2026.pdf", type: "pdf", size: "1.2 MB", course: "Web Development", date: "2026-06-15" },
    { id: 2, name: "CSS_Flexbox_Grid_Cheatsheet.pdf", type: "pdf", size: "3.4 MB", course: "Frontend Development", date: "2026-06-18" },
    { id: 3, name: "React_State_vs_Props_Slides.pdf", type: "pdf", size: "5.8 MB", course: "React.js Framework", date: "2026-06-20" },
    { id: 4, name: "Express_REST_API_Boilerplate.zip", type: "code", size: "4.1 MB", course: "Backend Development", date: "2026-06-25" },
    { id: 5, name: "Docker_Compose_Cheat_Sheet.md", type: "text", size: "245 KB", course: "DevOps Basics", date: "2026-06-28" },
    { id: 6, name: "Student_Grading_Rubric_V1.xlsx", type: "spreadsheet", size: "820 KB", course: "Fullstack Advanced", date: "2026-06-30" }
  ]
};

const Materials = () => {
  const { addNotification, globalSearch } = useDashboard();
  const [materials, setMaterials] = useState(initialMaterials);

  const handleDownload = (fileName) => {
    alert(`Downloading: ${fileName}`);
    addNotification(`Downloaded curriculum file "${fileName}".`);
  };

  const filteredFolders = materials.folders.filter(f =>
    f.name.toLowerCase().includes(globalSearch.toLowerCase())
  );

  const filteredFiles = materials.files.filter(f =>
    f.name.toLowerCase().includes(globalSearch.toLowerCase()) ||
    f.course.toLowerCase().includes(globalSearch.toLowerCase())
  );

  const getFileIcon = (type) => {
    switch (type) {
      case 'code': return <FileCode className="h-5 w-5 text-emerald-500" />;
      case 'spreadsheet': return <FileSpreadsheet className="h-5 w-5 text-emerald-600" />;
      default: return <FileText className="h-5 w-5 text-blue-500" />;
    }
  };

  return (
    <div className="space-y-8 md:space-y-10 animate-fade-in text-slate-800 dark:text-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 relative">
        <div className="absolute top-[-24px] left-[-24px] w-80 h-36 rounded-full bg-blue-500/[0.04] blur-3xl pointer-events-none dark:hidden" />
        <div className="relative z-10">
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Learning Materials
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
            Access, view, and share PDFs, slides, and boilerplate zip files with students.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => {
            const name = prompt("Enter folder name:");
            if (name && name.trim()) {
              setMaterials(prev => ({
                ...prev,
                folders: [
                  ...prev.folders,
                  { id: Date.now(), name: name.trim(), itemsCount: 0, color: "text-blue-500 bg-blue-50 dark:bg-blue-900/20" }
                ]
              }));
              addNotification(`Created new shared folder "${name}".`);
            }
          }}
          className="w-full sm:w-auto py-2.5 px-4 flex items-center justify-center gap-2 rounded-xl cursor-pointer"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>New Folder</span>
        </Button>
      </div>

      <div className="space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Folder className="h-4.5 w-4.5 text-slate-400" />
          Folders
        </h2>
        
        {filteredFolders.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
            {filteredFolders.map((folder) => (
              <div
                key={folder.id}
                className="premium-card p-5 flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div className={`p-2.5 rounded-xl ${folder.color} transition-transform duration-200 group-hover:scale-105`}>
                    <Folder className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {folder.name}
                    </h3>
                    <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                      {folder.itemsCount} items
                    </span>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-400 dark:text-slate-500 italic pl-1">No folders match search query.</p>
        )}
      </div>

      <div className="premium-panel p-5 space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <HardDrive className="h-4.5 w-4.5 text-slate-400" />
          Resource Files
        </h2>

        {filteredFiles.length > 0 ? (
          <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900/50">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-6 py-4">File Name</th>
                  <th className="px-6 py-4">Course</th>
                  <th className="px-6 py-4">Size</th>
                  <th className="px-6 py-4">Uploaded</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {filteredFiles.map((file) => (
                  <tr key={file.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-3.5 whitespace-nowrap align-middle">
                      <div className="flex items-center gap-2.5">
                        {getFileIcon(file.type)}
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{file.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3.5 whitespace-nowrap align-middle font-medium">
                      {file.course}
                    </td>
                    <td className="px-6 py-3.5 whitespace-nowrap align-middle font-medium text-slate-500">
                      {file.size}
                    </td>
                    <td className="px-6 py-3.5 whitespace-nowrap align-middle font-medium text-slate-500">
                      {file.date}
                    </td>
                    <td className="px-6 py-3.5 whitespace-nowrap align-middle text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDownload(file.name)}
                        className="p-1.5 h-8 w-8 hover:text-blue-600 hover:border-blue-200 dark:hover:text-blue-400 dark:hover:border-blue-900 text-slate-400"
                        title={`Download ${file.name}`}
                        aria-label={`Download ${file.name}`}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-8 text-center text-slate-400 dark:text-slate-500">
            No resources match search query.
          </div>
        )}
      </div>
    </div>
  );
};

export default Materials;
