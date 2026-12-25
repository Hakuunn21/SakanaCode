export type DemoFileNode = {
  path: string;
  name: string;
  kind: "folder" | "file";
  children?: DemoFileNode[];
};

const DEMO_FILE_EXTS = ["rs", "ts", "md", "txt"] as const;

function createDemoFileTree(): DemoFileNode[] {
  const folders: DemoFileNode[] = Array.from({ length: 15 }, (_, index) => {
    const num = String(index + 1).padStart(2, "0");
    const folderPath = `demo/folder-${num}`;
    const nestedPath = `${folderPath}/sub-${num}`;
    const children: DemoFileNode[] = [
      {
        path: nestedPath,
        name: `sub-${num}`,
        kind: "folder",
        children: Array.from({ length: 4 }, (_, nestedIndex) => {
          const nestedNum = String(nestedIndex + 1).padStart(2, "0");
          const ext = DEMO_FILE_EXTS[nestedIndex % DEMO_FILE_EXTS.length];
          const name = `nested-${nestedNum}.${ext}`;
          return {
            path: `${nestedPath}/${name}`,
            name,
            kind: "file" as const,
          };
        }),
      },
      ...Array.from({ length: 6 }, (_, fileIndex) => {
        const fileNum = String(fileIndex + 1).padStart(2, "0");
        const ext = DEMO_FILE_EXTS[fileIndex % DEMO_FILE_EXTS.length];
        const name = `item-${num}-${fileNum}.${ext}`;
        return {
          path: `${folderPath}/${name}`,
          name,
          kind: "file" as const,
        };
      }),
    ];
    return {
      path: folderPath,
      name: `folder-${num}`,
      kind: "folder",
      children,
    };
  });

  const files: DemoFileNode[] = [
    { path: "demo/.gitignore", name: ".gitignore", kind: "file" },
    ...Array.from({ length: 44 }, (_, index) => {
      const num = String(index + 1).padStart(2, "0");
      const ext = DEMO_FILE_EXTS[index % DEMO_FILE_EXTS.length];
      const name = `file-${num}.${ext}`;
      return {
        path: `demo/${name}`,
        name,
        kind: "file" as const,
      };
    }),
  ];

  return [
    {
      path: "demo",
      name: "demo",
      kind: "folder",
      children: [...folders, ...files],
    },
  ];
}

export const DEMO_FILE_TREE: DemoFileNode[] = createDemoFileTree();

export function getDemoFileContent(path: string): string {
  return [
    `// ${path}`,
    ...Array.from({ length: 40 }, (_, index) => `demo line ${index + 1}`),
  ].join("\n");
}

export function findFileNode(
  nodes: DemoFileNode[],
  targetPath: string
): DemoFileNode | null {
  for (const node of nodes) {
    if (node.path === targetPath) return node;
    if (node.children) {
      const found = findFileNode(node.children, targetPath);
      if (found) return found;
    }
  }
  return null;
}

export function filterFileTree(
  nodes: DemoFileNode[],
  query: string
): DemoFileNode[] {
  if (!query) return nodes;
  const lowered = query.toLowerCase();
  const result: DemoFileNode[] = [];
  for (const node of nodes) {
    const matchesSelf = node.name.toLowerCase().includes(lowered);
    if (node.kind === "folder") {
      const filteredChildren = filterFileTree(node.children ?? [], query);
      if (matchesSelf || filteredChildren.length > 0) {
        result.push({
          ...node,
          children: matchesSelf ? node.children : filteredChildren,
        });
      }
    } else if (matchesSelf) {
      result.push(node);
    }
  }
  return result;
}
