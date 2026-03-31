import React from "react";
import {
  Handle,
  HandleType,
  OnConnect,
  Position,
  useNodeConnections,
} from "@xyflow/react";

interface CustomHandleProp {
  type: HandleType;
  position: Position;
  connectionCount: number;
  onConnect?: OnConnect;
}

const CustomHandle = (props: CustomHandleProp) => {
  const connections = useNodeConnections({
    handleType: props.type,
  });

  return (
    <Handle
      {...props}
      isConnectable={connections.length < props.connectionCount}
    />
  );
};

export default CustomHandle;
