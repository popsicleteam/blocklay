import {
  LoadingIcon,
  FolderIcon,
  OpenFolderIcon,
  FileIcon,
  EmptyFileIcon,
  PythonFileIcon,
  ImageFileIcon,
  MusicFileIcon,
  VideoFileIcon,
} from './file-icons';

const Icon = ({ file }) => {
  if (file.dir) {
    return Array.isArray(file.dir) ? <OpenFolderIcon /> : <FolderIcon />;
  }

  if (/\.(py|mpy)$/i.test(file.name)) return <PythonFileIcon />;
  if (/\.(png|jpg|jpeg|bmp)$/i.test(file.name)) return <ImageFileIcon />;
  if (/\.(mp3|wav)$/i.test(file.name)) return <MusicFileIcon />;
  if (/\.(mp4|avi|mov)$/i.test(file.name)) return <VideoFileIcon />;

  return file.size === 0 ? <EmptyFileIcon /> : <FileIcon />;
};

export const FileItem = ({ children, selected, icon, file, indexed, onClick }) => (
  <li
    class="px-2 group flex items-stretch gap-0.5 aria-selected:bg-gray-200 dark:aria-selected:bg-gray-700"
    aria-selected={selected}
    data-path={file?.path}
    onClick={onClick}
  >
    {indexed &&
      [...Array(indexed.length + 1).keys()].map((i) => (
        <div
          class="w-2 mr-2 shrink-0 inline-block border-r border-gray-300 dark:border-gray-600"
          key={i}
        ></div>
      ))}
    <div class="flex-1 flex items-center gap-0.5">
      {icon && <div class="size-4 inline-block">{icon}</div>}
      {file && (
        <>
          <div class="size-4 inline-block group-aria-busy:hidden">
            <Icon file={file} />
          </div>
          <div class="size-4 hidden group-aria-busy:inline-block">
            <LoadingIcon />
          </div>
        </>
      )}
      <div class="p-0.5 inline-block">{file ? file.name : children}</div>
    </div>
  </li>
);
