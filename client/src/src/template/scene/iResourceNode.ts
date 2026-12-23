import type { ITemplate } from "../iTemplate"
import type { IResourceTree } from "./IResourceTree"

export interface IResourceNode {
    id: string
    key: string
    name: string
    nodeInfo: string
    aligned: boolean
    isTemp?: boolean
    tree: IResourceTree
    template: ITemplate | null
    template_name: string | null
    parent: IResourceNode | null
    children: Map<string, IResourceNode>
}