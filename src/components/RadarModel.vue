<template>
  <div ref="containerRef" class="radar-model-container" />
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

const containerRef = ref<HTMLDivElement>()

let renderer: THREE.WebGLRenderer
let scene: THREE.Scene
let camera: THREE.PerspectiveCamera
let controls: OrbitControls
let turntable: THREE.Group
let animationId: number
let gridTexture: THREE.CanvasTexture

function createGridTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 340
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#f5f5f5'
  ctx.fillRect(0, 0, 512, 340)

  ctx.strokeStyle = '#d8d8d8'
  ctx.lineWidth = 1
  for (let x = 0; x <= 512; x += 32) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, 340)
    ctx.stroke()
  }
  for (let y = 0; y <= 340; y += 34) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(512, y)
    ctx.stroke()
  }

  ctx.fillStyle = '#c8c8c8'
  for (let x = 16; x < 512; x += 32) {
    for (let y = 17; y < 340; y += 34) {
      ctx.beginPath()
      ctx.arc(x, y, 3, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  return new THREE.CanvasTexture(canvas)
}

function buildRadar(): THREE.Group {
  const radarGroup = new THREE.Group()

  // Ground grid helper (subtle reference plane)
  const gridHelper = new THREE.PolarGridHelper(6, 32, 24, 64, 0xd0d0d0, 0xd0d0d0)
  gridHelper.position.y = -2.5
  radarGroup.add(gridHelper)

  // Base platform
  const baseGeo = new THREE.CylinderGeometry(2.5, 2.8, 0.5, 48)
  const baseMat = new THREE.MeshStandardMaterial({ color: 0xf0f0f0, roughness: 0.3, metalness: 0.3 })
  const base = new THREE.Mesh(baseGeo, baseMat)
  base.position.y = -2
  base.castShadow = true
  base.receiveShadow = true
  radarGroup.add(base)

  // Base trim ring
  const ringGeo = new THREE.TorusGeometry(2.55, 0.06, 16, 64)
  const ringMat = new THREE.MeshStandardMaterial({ color: 0xd0d0d0, roughness: 0.2, metalness: 0.4 })
  const ring = new THREE.Mesh(ringGeo, ringMat)
  ring.position.y = -1.72
  // radarGroup.add(ring)

  // Rotating turntable group
  turntable = new THREE.Group()
  radarGroup.add(turntable)

  // Turntable disc
  const turntableGeo = new THREE.CylinderGeometry(1.8, 1.9, 0.25, 48)
  const turntableMat = new THREE.MeshStandardMaterial({ color: 0xe8e8e8, roughness: 0.25, metalness: 0.35 })
  const turntableMesh = new THREE.Mesh(turntableGeo, turntableMat)
  turntableMesh.position.y = -1.5
  turntableMesh.castShadow = true
  turntable.add(turntableMesh)

  // Central column
  const columnGeo = new THREE.CylinderGeometry(0.4, 0.5, 1.8, 32)
  const columnMat = new THREE.MeshStandardMaterial({ color: 0xe0e0e0, roughness: 0.25, metalness: 0.3 })
  const column = new THREE.Mesh(columnGeo, columnMat)
  column.position.y = -0.5
  column.castShadow = true
  turntable.add(column)

  // Support bracket
  const bracketGeo = new THREE.BoxGeometry(0.8, 0.15, 0.5)
  const bracketMat = new THREE.MeshStandardMaterial({ color: 0xdadada, roughness: 0.25, metalness: 0.35 })
  const bracket = new THREE.Mesh(bracketGeo, bracketMat)
  bracket.position.set(0, 0.5, 0.3)
  turntable.add(bracket)

  // Antenna array group (tilted)
  const antennaGroup = new THREE.Group()
  antennaGroup.position.set(0, 0.9, 0.6)
  antennaGroup.rotation.x = -0.25
  turntable.add(antennaGroup)

  // Antenna panel backing
  const panelGeo = new THREE.BoxGeometry(3.5, 2.4, 0.2)
  const panelMat = new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.25, metalness: 0.3 })
  const panel = new THREE.Mesh(panelGeo, panelMat)
  panel.castShadow = true
  antennaGroup.add(panel)

  // Antenna array face
  const faceGeo = new THREE.PlaneGeometry(3.3, 2.2)
  const faceMat = new THREE.MeshStandardMaterial({
    map: gridTexture,
    color: 0xf8f8f8,
    roughness: 0.2,
    metalness: 0.2,
  })
  const face = new THREE.Mesh(faceGeo, faceMat)
  face.position.z = 0.11
  antennaGroup.add(face)

  // Horizontal grid lines on the face
  const lineMat = new THREE.MeshStandardMaterial({ color: 0xb0b0b0, roughness: 0.15, metalness: 0.4 })
  for (let row = 1; row <= 11; row++) {
    const lineGeo = new THREE.PlaneGeometry(3.1, 0.06)
    const line = new THREE.Mesh(lineGeo, lineMat)
    line.position.set(0, (row - 6) * 0.18, 0.12)
    antennaGroup.add(line)
  }

  // Vertical grid lines
  for (let col = 1; col <= 8; col++) {
    const lineGeo = new THREE.PlaneGeometry(0.03, 2.15)
    const line = new THREE.Mesh(lineGeo, lineMat.clone())
    line.position.set((col - 4.5) * 0.36, 0, 0.13)
    antennaGroup.add(line)
  }

  // Frame borders
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xc0c0c0, roughness: 0.2, metalness: 0.4 })
  const topFrame = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.06, 0.06), frameMat)
  topFrame.position.set(0, 1.18, 0.11)
  antennaGroup.add(topFrame)

  const bottomFrame = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.06, 0.06), frameMat.clone())
  bottomFrame.position.set(0, -1.18, 0.11)
  antennaGroup.add(bottomFrame)

  const leftFrame = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.42, 0.06), frameMat.clone())
  leftFrame.position.set(1.78, 0, 0.11)
  antennaGroup.add(leftFrame)

  const rightFrame = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.42, 0.06), frameMat.clone())
  rightFrame.position.set(-1.78, 0, 0.11)
  antennaGroup.add(rightFrame)

  // Electronics cabin behind antenna
  const cabinGroup = new THREE.Group()
  cabinGroup.position.set(0, 0.85, -0.3)
  turntable.add(cabinGroup)

  const cabinGeo = new THREE.BoxGeometry(2, 1.2, 1.2)
  const cabinMat = new THREE.MeshStandardMaterial({ color: 0xe8e8e8, roughness: 0.3, metalness: 0.3 })
  const cabin = new THREE.Mesh(cabinGeo, cabinMat)
  cabin.castShadow = true
  cabinGroup.add(cabin)

  const ventGeo = new THREE.PlaneGeometry(1.6, 0.8)
  const ventMat = new THREE.MeshStandardMaterial({ color: 0xd8d8d8, roughness: 0.4, metalness: 0.2 })
  const vent = new THREE.Mesh(ventGeo, ventMat)
  vent.position.set(0, 0.2, 0.61)
  cabinGroup.add(vent)

  return radarGroup
}

function animate() {
  animationId = requestAnimationFrame(animate)

  if (turntable) {
    turntable.rotation.y += 0.003
  }

  controls.update()
  renderer.render(scene, camera)
}

function onResize() {
  if (!containerRef.value) return
  const { clientWidth, clientHeight } = containerRef.value
  camera.aspect = clientWidth / (clientHeight || 1)
  camera.updateProjectionMatrix()
  renderer.setSize(clientWidth, clientHeight)
}

onMounted(() => {
  if (!containerRef.value) return

  // Texture
  gridTexture = createGridTexture()

  // Renderer
  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(containerRef.value.clientWidth, containerRef.value.clientHeight)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.setClearColor(0x1a1a2e, 1)
  containerRef.value.appendChild(renderer.domElement)

  // Scene
  scene = new THREE.Scene()

  // Camera
  camera = new THREE.PerspectiveCamera(
    50,
    containerRef.value.clientWidth / (containerRef.value.clientHeight || 1),
    0.1,
    1000,
  )
  camera.position.set(8, 5, 10)
  camera.lookAt(0, 1.5, 0)

  // Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
  scene.add(ambientLight)

  const sunLight = new THREE.DirectionalLight(0xffffff, 0.8)
  sunLight.position.set(10, 15, 10)
  sunLight.castShadow = true
  sunLight.shadow.mapSize.width = 1024
  sunLight.shadow.mapSize.height = 1024
  sunLight.shadow.camera.near = 0.5
  sunLight.shadow.camera.far = 60
  sunLight.shadow.camera.left = -15
  sunLight.shadow.camera.right = 15
  sunLight.shadow.camera.top = 15
  sunLight.shadow.camera.bottom = -15
  scene.add(sunLight)

  const fillLight = new THREE.DirectionalLight(0xffffff, 0.3)
  fillLight.position.set(-5, 5, -5)
  scene.add(fillLight)

  const accentLight = new THREE.PointLight(0xcccccc, 0.25, 20)
  accentLight.position.set(0, 8, 0)
  scene.add(accentLight)

  // Radar model
  const radar = buildRadar()
  scene.add(radar)

  // Controls
  controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.08
  controls.minDistance = 4
  controls.maxDistance = 20
  controls.maxPolarAngle = Math.PI / 2.4
  controls.autoRotate = true
  controls.autoRotateSpeed = 0.3
  controls.target.set(0, 1, 0)

  // Start render loop
  animate()

  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(animationId)
  window.removeEventListener('resize', onResize)
  controls?.dispose()
  renderer?.dispose()
  gridTexture?.dispose()
  if (containerRef.value) {
    containerRef.value.innerHTML = ''
  }
})
</script>

<style lang="scss" scoped>
.radar-model-container {
  position: fixed;
  inset: 0;
  z-index: 0;

  canvas {
    display: block;
  }
}
</style>
