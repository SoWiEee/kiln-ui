<script setup lang="ts">
import KCallout from "@kiln/callout/KCallout.vue"
import { KCard, KCardDescription, KCardTitle } from "@kiln/card"
import { KKicker, KLead, KProse } from "@kiln/prose"
</script>

<template>
  <KProse data-testid="prose">
    <KKicker>課程 · 第三章</KKicker>
    <h2 id="prose-title">為什麼我們會內耗</h2>
    <KLead>內耗不是個性問題，而是一套可以拆解的反應模式。</KLead>
    <p>
      這一章用三個問題整理內耗的來源，最後附上一份練習。讀到
      <a href="#prose-practice">練習</a> 之前，先記下你最近一次覺得累的時刻。版本 2.0 起，練習改成每週一次。
    </p>
    <h3>三個來源</h3>
    <ul>
      <li>對自己的要求高於能力</li>
      <li>在意別人的評價，<mark>卻不確定標準在哪裡</mark></li>
      <li>把情緒當成需要立刻解決的問題</li>
    </ul>
    <blockquote><p>「我們受苦的，往往是對事情的看法，而不是事情本身。」</p></blockquote>
    <KCallout type="tip">每天睡前寫下一件做完的事，連續七天。</KCallout>
    <KCallout type="warning" data-testid="callout-warning">練習時如果感到強烈不適，先停下來。</KCallout>
    <KCallout type="danger" title="不要這樣做" data-testid="callout-danger">
      用 <code>Ctrl</code> 加 <kbd>Z</kbd> 復原不了已經說出口的話。
    </KCallout>
    <KCard data-testid="prose-card">
      <KCardTitle>卡片不受文章樣式影響</KCardTitle>
      <KCardDescription>這張卡放在文章裡，但標題和段落維持卡片自己的樣式。</KCardDescription>
    </KCard>
    <h3 id="prose-practice">練習</h3>
    <ol>
      <li>寫下事件</li>
      <li>寫下當下的念頭</li>
      <li>寫下另一種解讀</li>
    </ol>
    <pre tabindex="0"><code>const tired = moments.filter((m) =&gt; m.energy &lt; 3)</code></pre>
    <div class="k-prose-scroll" tabindex="0" role="region" aria-label="每週紀錄">
      <table data-testid="prose-table">
        <thead>
          <tr>
            <th scope="col">週次</th>
            <th scope="col">完成次數</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">第一週</th>
            <td>11</td>
          </tr>
          <tr>
            <th scope="row">第二週</th>
            <td>88</td>
          </tr>
        </tbody>
      </table>
    </div>
  </KProse>
</template>
