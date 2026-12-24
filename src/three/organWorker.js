import { generateOrganParticleBuffers } from './organGeometries'

/**
 * Web Worker: generates 2 anatomical particle buffers (Lungs & Heart) off-thread
 * and returns them as zero-copy Transferable ArrayBuffers.
 */
self.onmessage = (event) => {
  const count = event.data?.count || 36000
  const data = generateOrganParticleBuffers(count)

  const transferables = [
    data.scene0.positions.buffer,
    data.scene0.normals.buffer,
    data.scene0.aos.buffer,
    data.scene1.positions.buffer,
    data.scene1.normals.buffer,
    data.scene1.aos.buffer,
    data.seeds.buffer,
  ]

  self.postMessage(data, transferables)
}
