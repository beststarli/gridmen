import type { IResourceNode } from "./iResourceNode"

export interface IResourceTree {
    root: IResourceNode

    setRoot(root: IResourceNode): Promise<void>
    alignNodeInfo(node: IResourceNode, force: boolean): Promise<void>
}
