"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Node } from "@xyflow/react";

interface NodeDetailSideBarProps {
  selected_node?: Node;
}

/**
 * Sidebar for a selected node.
 * Allow selection of properties
 * @param param0
 * @returns
 */
export function BlockSidebar({ selected_node }: NodeDetailSideBarProps) {
  if (!selected_node) return undefined;

  return (
    <Sidebar>
      <SidebarHeader>
        <h1>{selected_node.data.name}</h1>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup />
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
