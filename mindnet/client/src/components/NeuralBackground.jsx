import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function NeuralBackground() {
	const mountRef = useRef(null)
	useEffect(() => {
		const mount = mountRef.current
		const scene = new THREE.Scene()
		const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000)
		camera.position.z = 100
		const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
		renderer.setSize(window.innerWidth, window.innerHeight)
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
		mount.appendChild(renderer.domElement)

		const nodes = []
		const lines = []
		const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0xff1a1a })
		const lineMaterial = new THREE.LineBasicMaterial({ color: 0x101010, transparent: true, opacity: 0.6 })

		const nodeCount = 80
		for (let i = 0; i < nodeCount; i++) {
			const geometry = new THREE.SphereGeometry(1.5, 12, 12)
			const mesh = new THREE.Mesh(geometry, nodeMaterial)
			mesh.position.set((Math.random() - 0.5) * 200, (Math.random() - 0.5) * 120, (Math.random() - 0.5) * 120)
			mesh.userData.velocity = new THREE.Vector3((Math.random()-0.5)*0.2, (Math.random()-0.5)*0.2, (Math.random()-0.5)*0.2)
			scene.add(mesh)
			nodes.push(mesh)
		}

		function connectNodes() {
			lines.forEach(l => scene.remove(l))
			lines.length = 0
			for (let i = 0; i < nodes.length; i++) {
				for (let j = i + 1; j < nodes.length; j++) {
					const a = nodes[i].position
					const b = nodes[j].position
					const dist = a.distanceTo(b)
					if (dist < 40) {
						const points = [a.clone(), b.clone()]
						const geo = new THREE.BufferGeometry().setFromPoints(points)
						const line = new THREE.Line(geo, lineMaterial)
						scene.add(line)
						lines.push(line)
					}
				}
			}
		}

		let raf
		const animate = () => {
			raf = requestAnimationFrame(animate)
			nodes.forEach(n => {
				n.position.add(n.userData.velocity)
				;['x','y','z'].forEach(axis => {
					if (n.position[axis] > 100 || n.position[axis] < -100) {
						n.userData.velocity[axis] *= -1
					}
				})
			})
			connectNodes()
			renderer.render(scene, camera)
		}
		animate()

		const onResize = () => {
			camera.aspect = window.innerWidth / window.innerHeight
			camera.updateProjectionMatrix()
			renderer.setSize(window.innerWidth, window.innerHeight)
		}
		window.addEventListener('resize', onResize)

		return () => {
			cancelAnimationFrame(raf)
			window.removeEventListener('resize', onResize)
			mount.removeChild(renderer.domElement)
			renderer.dispose()
		}
	}, [])

	return <div ref={mountRef} className="neural-bg" />
}