// A barra de status do HandsOff OS (à esquerda).
import * as vscode from 'vscode'

import type { Execucao, Skill, Workspace } from '../shared/protocolo'

function curto(texto: string, maximo: number): string {
  return texto.length > maximo ? `${texto.slice(0, maximo - 1).trimEnd()}…` : texto
}

export class BarraDeStatus implements vscode.Disposable {
  private readonly item = vscode.window.createStatusBarItem('handsoff-os.status', vscode.StatusBarAlignment.Left, 100)

  constructor() {
    this.item.name = 'HandsOff OS'
    this.item.text = '$(rocket) HandsOff OS'
    this.item.command = 'handsoff-os.abrirPainel'
    this.item.show()
  }

  atualizar(ws: Workspace, rodando: Execucao | undefined, skills: readonly Skill[], comDetalhes: boolean): void {
    if (rodando !== undefined) {
      const skill = skills.find(s => s.nome === rodando.skill)
      this.item.text = `$(sync~spin) HandsOff · ${curto(skill?.rotulo ?? rodando.skill ?? 'pedido', 30)}`
      this.item.tooltip = `O HandsOff está trabalhando: ${curto(rodando.pedido || (skill?.rotulo ?? ''), 120)}\nClique pra abrir o console.`
      this.item.command = 'handsoff-os.abrirConsole'
      return
    }
    this.item.command = 'handsoff-os.abrirPainel'
    if (!ws.instalado || !comDetalhes) {
      this.item.text = '$(rocket) HandsOff OS'
      this.item.tooltip = ws.instalado
        ? 'Abrir o painel do HandsOff OS'
        : ws.raiz === null
          ? 'HandsOff OS: abra a pasta do seu negócio'
          : 'HandsOff OS: esta pasta ainda não tem a memória do negócio. Clique pra abrir o painel.'
      return
    }
    const partes = ['$(rocket) HandsOff OS', curto(ws.nome ?? 'negócio sem nome', 30)]
    if (ws.foco !== null) partes.push(`foco: ${curto(ws.foco, 40)}`)
    this.item.text = partes.join(' · ')
    const memoria = ws.arquivos.map(a => `${a.preenchido ? '●' : '○'} ${a.rotulo}`).join('\n')
    this.item.tooltip = `${ws.nome ?? 'HandsOff OS'}${ws.negocio ? `\n${ws.negocio}` : ''}\n\n${memoria}\n\nClique pra abrir o painel.`
  }

  dispose(): void {
    this.item.dispose()
  }
}
