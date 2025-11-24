import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { md3 } from 'vuetify/blueprints'
import '@mdi/font/css/materialdesignicons.css'

export default createVuetify({
  components,
  directives,
  blueprint: md3,
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#6750A4',
          secondary: '#625B71',
          surface: '#FEF7FF',
          background: '#FEF7FF',
          error: '#B3261E',
          onPrimary: '#FFFFFF',
          onSecondary: '#FFFFFF',
          onSurface: '#1C1B1F',
          onBackground: '#1C1B1F',
          onError: '#FFFFFF',
        },
      },
    },
  },
  defaults: {
    VBtn: {
      style: 'text-transform: none;',
    },
  },
})
