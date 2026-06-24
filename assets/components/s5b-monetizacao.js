document.getElementById("slides-container").insertAdjacentHTML(
  "beforeend",
  `
<!-- S5B — MONETIZAÇÃO -->
<section class="slide w-full min-h-screen relative overflow-hidden flex flex-col bg-[#F4F8F5]" id="s5b" data-i="8">
  <div class="absolute top-0 left-0 right-0 h-[72px] flex items-center justify-between px-[34px] z-10 overflow-visible">
    <img src="assets/images/logotipo_branco.png" alt="Habii.tech" style="height:150px;width:auto;display:block;padding-left:0;">
    <span class="text-eyebrow uppercase text-ink-soft">Monetização</span>
  </div>
  <div class="flex-1 grid grid-cols-2 gap-0 pt-20">

    <!-- left -->
    <div class="px-14 py-12 flex flex-col justify-center">
      <div class="text-eyebrow uppercase text-brand-dark mb-[14px]">Nova fonte de receita</div>
      <h2 class="text-h2 text-ink mb-5">A plataforma que<br><em class="text-brand-soft not-italic">se paga.</em></h2>
      <p class="text-body text-ink-muted mb-[18px] max-w-[400px]">Mais que uma ferramenta de atendimento: cobre uma mensalidade dos alunos da mentoria pelo acesso à plataforma e transforme o investimento em <strong class="text-ink-body font-semibold">receita recorrente</strong>.</p>

      <!-- hero card: receita recorrente -->
      <div class="inv-box bg-ink rounded-[20px] p-9 mt-5 relative overflow-hidden">
        <div class="absolute -top-16 -right-16 w-[220px] h-[220px] rounded-full pointer-events-none" style="background:radial-gradient(circle,rgba(29,185,84,.16) 0%,transparent 70%);"></div>
        <div class="text-eyebrow-sm uppercase text-brand mb-[18px]">Receita recorrente estimada</div>
        <div class="flex items-baseline gap-3 mb-[6px]">
          <span class="font-black text-white tracking-[-0.04em] leading-none" style="font-size:clamp(40px,5vw,64px);">R$ 4.900</span>
          <span class="text-h4 text-brand">/mês</span>
        </div>
        <div class="text-body-sm text-white/40 mb-6">≈ <strong class="text-white/70 font-semibold">R$ 58.800</strong> por ano em receita recorrente</div>
        <div class="h-px bg-white/[0.08] mb-[18px]"></div>
        <div class="flex items-center gap-2.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1DB954" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
          <span class="text-body-sm text-white/55">O investimento se paga em <strong class="text-white font-semibold">~7 meses</strong>.</span>
        </div>
      </div>
    </div>

    <!-- right -->
    <div class="bg-surface-card border-l border-surface-line px-12 py-10 flex flex-col gap-6 justify-center">

      <!-- como funciona -->
      <div>
        <div class="text-eyebrow-sm uppercase text-brand-dark mb-3">Como funciona</div>
        <div class="flex flex-col gap-[10px]">
          <div class="flex items-center gap-[14px] bg-surface-page border border-surface-line rounded-[14px] px-4 py-[14px]">
            <div class="w-9 h-9 flex-shrink-0 bg-brand-bg border border-brand-border rounded-[9px] flex items-center justify-center">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#158A3E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <div>
              <div class="text-h4 text-ink">Acesso por assinatura</div>
              <div class="text-body-sm text-ink-muted mt-[2px] leading-[1.5]">Cada aluno paga para usar a plataforma no atendimento</div>
            </div>
          </div>
          <div class="flex items-center gap-[14px] bg-surface-page border border-surface-line rounded-[14px] px-4 py-[14px]">
            <div class="w-9 h-9 flex-shrink-0 bg-brand-bg border border-brand-border rounded-[9px] flex items-center justify-center">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#158A3E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"/></svg>
            </div>
            <div>
              <div class="text-h4 text-ink">Receita previsível</div>
              <div class="text-body-sm text-ink-muted mt-[2px] leading-[1.5]">Quanto mais alunos ativos, maior a receita mensal</div>
            </div>
          </div>
          <div class="flex items-center gap-[14px] bg-surface-page border border-surface-line rounded-[14px] px-4 py-[14px]">
            <div class="w-9 h-9 flex-shrink-0 bg-brand-bg border border-brand-border rounded-[9px] flex items-center justify-center">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#158A3E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <div>
              <div class="text-h4 text-ink">Você no controle</div>
              <div class="text-body-sm text-ink-muted mt-[2px] leading-[1.5]">Painel do administrador define quem tem acesso ativo</div>
            </div>
          </div>
        </div>
      </div>

      <!-- conta da projeção -->
      <div>
        <div class="text-eyebrow-sm uppercase text-ink-soft mb-3">A conta da projeção</div>
        <div class="bg-surface-page border border-surface-line rounded-[16px] px-5 py-[18px]">
          <div class="flex items-center justify-between py-[7px]">
            <span class="text-body-sm text-ink-muted">Mensalidade por aluno</span>
            <span class="text-h4 text-ink">R$ 49<small class="text-caption font-normal text-ink-soft">/mês</small></span>
          </div>
          <div class="flex items-center justify-between py-[7px] border-t border-surface-line">
            <span class="text-body-sm text-ink-muted">Base de alunos ativos</span>
            <span class="text-h4 text-ink">100</span>
          </div>
          <div class="flex items-center justify-between pt-[11px] mt-[4px] border-t border-surface-line">
            <span class="text-caption uppercase tracking-[.06em] font-bold text-brand-dark">Receita / mês</span>
            <span class="text-h3 text-brand-dark">R$ 4.900</span>
          </div>
        </div>
        <div class="text-micro text-ink-soft mt-2.5 leading-[1.5]">* Projeção ilustrativa. Valores e base de alunos definidos pela Dra. Anne.</div>
      </div>

    </div>
  </div>
</section>
`,
);
