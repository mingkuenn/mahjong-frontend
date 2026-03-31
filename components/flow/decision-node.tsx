import React, { Component, memo } from "react";
import { Handle, Position } from "@xyflow/react";
import CustomHandle from "./single-target-node";

interface MemoProps {
  data: any;
  isConnectable?: boolean;
}

export default memo(({ data, isConnectable }: MemoProps) => {
  return (
    <>
      <Handle
        type="source"
        position={Position.Top}
        onConnect={(params) => console.log("handle onConnect", params)}
        isConnectable={isConnectable}
      />

      <CustomHandle
        type="target"
        position={Position.Right}
        connectionCount={1}
      />
      <CustomHandle
        type="target"
        position={Position.Right}
        connectionCount={1}
      />
    </>
  );
});
