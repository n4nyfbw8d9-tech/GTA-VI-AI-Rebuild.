
import * as THREE from "three";

import { SimplifyModifier } from
"https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/modifiers/SimplifyModifier.js";

const modifier = new SimplifyModifier();

export function optimizeGeometry(geometry, reduction = 0.4) {
  if (!geometry || !geometry.attributes.position) {
    throw new Error("Invalid 3D geometry");
  }

  const original = geometry.clone();
  const vertexCount = original.attributes.position.count;

  if (vertexCount < 30) {
    return {
      geometry: original,
      originalVertices: vertexCount,
      optimizedVertices: vertexCount,
      savedPercent: 0
    };
  }

  const removeCount = Math.floor(
    vertexCount * Math.min(0.7, Math.max(0, reduction))
  );

  try {
    const optimized = modifier.modify(
      original,
      removeCount
    );

    optimized.computeVertexNormals();
    optimized.computeBoundingSphere();

    const optimizedVertices =
      optimized.attributes.position.count;

    const savedPercent = Math.max(
      0,
      Math.round(
        (1 - optimizedVertices / vertexCount) * 100
      )
    );

    return {
      geometry: optimized,
      originalVertices: vertexCount,
      optimizedVertices,
      savedPercent
    };

  } catch (error) {
    original.dispose();
    throw error;
  }
}

export function optimizeMesh(mesh, reduction = 0.4) {
  if (!mesh.isMesh) {
    throw new Error("Object must be a THREE.Mesh");
  }

  const result = optimizeGeometry(
    mesh.geometry,
    reduction
  );

  const optimizedMesh = new THREE.Mesh(
    result.geometry,
    mesh.material
  );

  optimizedMesh.position.copy(mesh.position);
  optimizedMesh.rotation.copy(mesh.rotation);
  optimizedMesh.scale.copy(mesh.scale);

  return {
    mesh: optimizedMesh,
    stats: {
      originalVertices: result.originalVertices,
      optimizedVertices: result.optimizedVertices,
      savedPercent: result.savedPercent
    }
  };
}
