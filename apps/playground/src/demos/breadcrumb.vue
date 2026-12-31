<script setup lang="ts">
import { KBreadcrumb, KBreadcrumbItem, KBreadcrumbLink, KBreadcrumbList, KBreadcrumbPage } from "@kiln/breadcrumb"
</script>

<template>
  <KBreadcrumb>
    <KBreadcrumbList>
      <KBreadcrumbItem><KBreadcrumbLink href="#breadcrumb">課程</KBreadcrumbLink></KBreadcrumbItem>
      <KBreadcrumbItem><KBreadcrumbLink href="#breadcrumb">陶藝入門</KBreadcrumbLink></KBreadcrumbItem>
      <KBreadcrumbItem><KBreadcrumbPage>第 3 週：上釉</KBreadcrumbPage></KBreadcrumbItem>
    </KBreadcrumbList>
  </KBreadcrumb>
</template>
