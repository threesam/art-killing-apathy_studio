import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import Logo from './components/Logo'
import { media } from 'sanity-plugin-media'
import { schemaTypes } from './schemas'
import { visionTool } from '@sanity/vision'

export default defineConfig({
  name: 'ArtKillingApathy',
  title: 'Art Killing Apathy',
  projectId: 'ppo5s5uj',
  dataset: 'production',
  // Existing document links use the original /desk tool name.
  plugins: [structureTool({ name: 'desk' }), media(), visionTool()],
  schema: {
    types: schemaTypes,
  },
  studio: {
    components: {
      logo: Logo,
    },
  },
})
