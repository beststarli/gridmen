import type { ITemplate } from "../iTemplate"
import { unlinkNode } from '../api/node'
import type { IResourceNode } from './iResourceNode'
import type { ResourceTree } from './ResourceTree'

export class ResourceNode implements IResourceNode {
    key: string
    lockId: string | null = null
    aligned: boolean = false
    isTemp: boolean = false
    tree: ResourceTree
    template: ITemplate | null
    parent: IResourceNode | null
    children: Map<string, IResourceNode> = new Map()

    context: any
    mountParams: any | null = null

    get id(): string { return this.key }
    get name(): string { return this.key.split('.').pop() || '' }
    get template_name(): string { return this.template?.templateName || '' }

    // private _pageContext: DefaultPageContext | undefined | null = null

    constructor(tree: ResourceTree, node_key: string, parent: IResourceNode | null, template: ITemplate | null) {
        this.key = node_key
        this.tree = tree
        this.parent = parent
        this.template = template
        this.context = undefined
        this.mountParams = undefined
    }

    async close(): Promise<void> {
        const cleanup = (this.context as any)?.__cleanup as Record<string, (() => void)> ?? {}
        for (const dispose of Object.values(cleanup)) {
            dispose?.()
        }
        if (this.context) {
            delete (this.context as any).__cleanup
        }

        if (!this.isTemp && this.lockId) {
            await unlinkNode(this.nodeInfo, this.lockId!)
            this.lockId = null
        }
    }

    get nodeInfo(): string {
        return this.tree.leadIP ? `${this.tree.leadIP}::${this.key}` : this.key
    }
}