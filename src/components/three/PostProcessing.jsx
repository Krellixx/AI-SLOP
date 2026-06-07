import {
  EffectComposer,
  Bloom,
  DepthOfField,
  ChromaticAberration,
  Vignette,
} from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { Vector2 } from 'three'

/**
 * Post-processing pipeline: bloom, depth of field, chromatic aberration, vignette.
 */
export default function PostProcessingEffects({
  enableBloom = true,
  enableDOF = true,
  enableChromaticAberration = true,
}) {
  return (
    <EffectComposer multisampling={0}>
      {enableBloom && (
        <Bloom
          intensity={1.2}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
      )}
      {enableDOF && (
        <DepthOfField
          focusDistance={0.01}
          focalLength={0.02}
          bokehScale={3}
          height={480}
        />
      )}
      {enableChromaticAberration && (
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={new Vector2(0.0005, 0.0005)}
        />
      )}
      <Vignette offset={0.3} darkness={0.7} blendFunction={BlendFunction.NORMAL} />
    </EffectComposer>
  )
}