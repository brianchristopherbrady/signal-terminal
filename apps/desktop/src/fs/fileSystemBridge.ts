export interface FileEntry {
  name: string;
  path: string;
  kind: 'file' | 'directory';
  size?: number;
  modifiedAt?: string;
}

export interface FileStat {
  path: string;
  kind: 'file' | 'directory';
  size: number;
  modifiedAt?: string;
}

export interface SearchResult {
  path: string;
  line?: number;
  preview: string;
}

export interface FileSystemBridge {
  readFile(path: string): Promise<string | ArrayBuffer>;
  listDirectory(path: string): Promise<FileEntry[]>;
  stat(path: string): Promise<FileStat>;
  searchFiles(query: string, root?: string): Promise<SearchResult[]>;
}

export class UnavailableFileSystemBridge implements FileSystemBridge {
  async readFile(path: string): Promise<string | ArrayBuffer> {
    throw new Error(`File read is unavailable until the desktop file bridge is connected: ${path}`);
  }

  async listDirectory(path: string): Promise<FileEntry[]> {
    throw new Error(`Directory listing is unavailable until the desktop file bridge is connected: ${path}`);
  }

  async stat(path: string): Promise<FileStat> {
    throw new Error(`File stat is unavailable until the desktop file bridge is connected: ${path}`);
  }

  async searchFiles(query: string, root = '.'): Promise<SearchResult[]> {
    throw new Error(`File search is unavailable until the desktop file bridge is connected: ${query} in ${root}`);
  }
}
