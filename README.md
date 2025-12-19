# Tracker de Gordura Corporal

Aplicação web moderna para rastreamento e análise de composição corporal através de fotos.

## 🚀 Funcionalidades

- **Captura de Fotos**: Tire fotos diretamente pela câmera do dispositivo ou faça upload de imagens
- **Análise Corporal**: Sistema preparado para análise de gordura corporal, massa muscular e medidas
- **Histórico**: Visualize e gerencie todas as suas análises anteriores
- **Armazenamento Local**: Todas as análises são salvas localmente no navegador
- **Interface Moderna**: Design responsivo e intuitivo

## 📋 Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

## 🛠️ Instalação

1. Instale as dependências:
```bash
npm install
```

2. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

3. Acesse a aplicação em `http://localhost:5173`

## 📦 Build para Produção

```bash
npm run build
```

Os arquivos otimizados estarão na pasta `dist/`.

## 🔧 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── BodyFatTracker.tsx    # Componente principal do tracker
│   ├── CameraCapture.tsx      # Captura de foto pela câmera
│   ├── ScanAnimation.tsx      # Animação de scan com detecção real
│   ├── AnalysisView.tsx      # Visualização dos resultados
│   ├── ImprovementPoints.tsx  # Componente de pontos de melhoria
│   └── History.tsx            # Histórico de análises
├── services/            # Serviços
│   ├── poseDetection.ts       # Detecção de pose com MediaPipe
│   └── analysisService.ts    # Serviço de análise baseado em detecção real
├── types.ts            # Definições de tipos TypeScript
├── App.tsx             # Componente raiz
└── main.tsx            # Ponto de entrada
```

## 🤖 Detecção Real de Pose Corporal

A aplicação utiliza **MediaPipe Pose** para detectar pontos-chave do corpo humano em tempo real. A análise é baseada em:

- **33 pontos de pose** detectados (landmarks)
- **Cálculo de áreas corporais** baseado nos pontos detectados
- **Medidas reais** calculadas a partir da detecção
- **Análise de simetria** comparando lados direito e esquerdo
- **Score de proporção** baseado em relações corporais

### Como Funciona

1. **Detecção**: MediaPipe detecta 33 pontos-chave do corpo (ombros, cotovelos, quadris, joelhos, etc.)
2. **Cálculo de Áreas**: As áreas do corpo são calculadas dinamicamente baseadas nos pontos detectados
3. **Medidas**: Largura dos ombros, cintura, quadril e comprimentos são calculados
4. **Análise**: Métricas como gordura corporal e massa muscular são estimadas baseadas nas proporções detectadas
5. **Visualização**: Os pontos detectados são exibidos na imagem durante o scan

### Requisitos de Imagem

Para melhor detecção:
- Foto em pé, corpo completo visível
- Boa iluminação
- Fundo contrastante
- Postura frontal ou lateral
- Resolução mínima recomendada: 640x480px

## 📱 Tecnologias Utilizadas

- **React 18** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **MediaPipe Pose** - Detecção de pose corporal em tempo real
- **Lucide React** - Ícones modernos
- **CSS Modules** - Estilização modular

## 🔒 Permissões Necessárias

A aplicação requer acesso à câmera do dispositivo para captura de fotos. Certifique-se de permitir o acesso quando solicitado pelo navegador.

## 📝 Notas

- As análises são armazenadas no `localStorage` do navegador
- Para produção, considere implementar um backend para armazenamento seguro
- A detecção de pose é **real** usando MediaPipe - funciona completamente no navegador
- As métricas são calculadas baseadas nas medidas detectadas (estimativas baseadas em proporções)
- Para análises mais precisas de gordura corporal, considere integrar com APIs especializadas

## 🎨 Personalização

Os estilos podem ser personalizados através das variáveis CSS em `src/index.css`:

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #8b5cf6;
  /* ... outras variáveis */
}
```

