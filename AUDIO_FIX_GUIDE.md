# Audio Format Issue - Solución

## Problema
El archivo `innerblom.mp4` no se carga en el navegador como audio.

**Causa:** Los archivos MP4 son principalmente para video. Aunque pueden contener audio, algunos navegadores tienen problemas al cargar audio directo desde MP4.

## Soluciones

### Opción 1: Convertir a MP3 (Recomendado)
```bash
# Instala ffmpeg si no lo tienes
# Luego convierte el archivo:
ffmpeg -i public/music/innerblom.mp4 -q:a 0 -map a public/music/innerblom.mp3

# Actualiza la ruta en BookExperience.tsx:
const { currentTime: audioTime, start: startAudio } = useAudioSync('/music/innerblom.mp3')
```

### Opción 2: Convertir a WAV
```bash
ffmpeg -i public/music/innerblom.mp4 public/music/innerblom.wav

# En BookExperience.tsx:
const { currentTime: audioTime, start: startAudio } = useAudioSync('/music/innerblom.wav')
```

### Opción 3: Usar OGG (Mejor Compatibilidad)
```bash
ffmpeg -i public/music/innerblom.mp4 -c:a libvorbis -q:a 4 public/music/innerblom.ogg

# En BookExperience.tsx:
const { currentTime: audioTime, start: startAudio } = useAudioSync('/music/innerblom.ogg')
```

## Archivos a Actualizar

Una vez convertido el archivo, actualiza esta línea en:

**Archivo:** `src/components/book/BookExperience.tsx`
**Línea:** ~548

```typescript
// ANTES:
const { currentTime: audioTime, start: startAudio } = useAudioSync('/music/innerblom.mp4')

// DESPUÉS (si usas MP3):
const { currentTime: audioTime, start: startAudio } = useAudioSync('/music/innerblom.mp3')
```

## Verificación Rápida

Después de:
1. Convertir el archivo
2. Actualizar la ruta en BookExperience.tsx
3. Guardar
4. Recargar el navegador

Deberías ver en la consola:
```
✅ Audio ready: /music/innerblom.mp3 Duration: XXX
```

(En lugar del error: "Audio error: Event src: /music/innerblom.mp4")

## Por Qué MP3 Es Mejor

- ✅ Máxima compatibilidad con navegadores
- ✅ Comprimido (archivo más pequeño)
- ✅ Sin problemas con códecs
- ✅ Autoplay funciona mejor
- ✅ Estándar de la industria

---

**Una vez esto esté resuelto, la experiencia automática funcionará perfectamente:**
1. Usuario abre la página
2. Ve la portada mejorada
3. Hace click en "ABRIR"
4. 🎵 Música comienza automáticamente en 1:34
5. 📖 El libro avanza automáticamente
6. 🎬 Los videos aparecen en sus momentos
7. 🎞️ La experiencia es completamente cinematográfica y sincronizada
