import { Edge, Node } from "@xyflow/react";

export async function saveGraph(nodes: Node[], edges: Edge[]) {
  const ENDPOINT_URL = "https://localhost:8000";

  try {
    const response = await fetch(ENDPOINT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Keep your secret keys safe on the server!
        Authorization: `Bearer ${process.env.EXTERNAL_BACKEND_TOKEN}`,
      },
      body: JSON.stringify({
        graph_data: { nodes, edges },
        timestamp: new Date().toISOString(),
      }),
    });
    if (!response.ok) throw new Error("External server rejected the data");

    const result = await response.json();
    return { success: true, data: result };
  } catch (error) {
    console.error("Handoff failed:", error);
    return { success: false, error: "External backend unreachable" };
  }
}
