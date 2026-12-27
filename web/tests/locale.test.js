import test from 'node:test'
import assert from 'node:assert/strict'
import { detectBrowserLanguage, normalizeLanguage } from '../src/utils/locale.js'

test('detecta o primeiro idioma suportado do navegador', () => {
  assert.equal(detectBrowserLanguage(['pt-BR', 'en-US']), 'pt')
  assert.equal(detectBrowserLanguage(['en-US', 'pt-BR']), 'en')
  assert.equal(detectBrowserLanguage(['ja-JP']), 'ja')
  assert.equal(detectBrowserLanguage(['zh-Hans-CN']), 'zh')
  assert.equal(detectBrowserLanguage(['de-DE', 'fr-FR']), 'fr')
})

test('usa português como padrão quando nenhum idioma é suportado', () => {
  assert.equal(detectBrowserLanguage(['de-DE']), 'pt')
  assert.equal(detectBrowserLanguage([]), 'pt')
  assert.equal(detectBrowserLanguage(undefined), 'pt')
})

test('normaliza códigos de idioma', () => {
  assert.equal(normalizeLanguage('ES_es'), 'es')
  assert.equal(normalizeLanguage('ja-JP'), 'ja')
  assert.equal(normalizeLanguage('de'), null)
  assert.equal(normalizeLanguage(null), null)
})
