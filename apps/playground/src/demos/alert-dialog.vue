<script setup lang="ts">
import { ref } from "vue"
import {
  KAlertDialog,
  KAlertDialogBackdrop,
  KAlertDialogClose,
  KAlertDialogContent,
  KAlertDialogDescription,
  KAlertDialogFooter,
  KAlertDialogHeader,
  KAlertDialogTitle,
  KAlertDialogTrigger,
} from "@kiln/alert-dialog"

const answer = ref("尚未回答")
</script>

<template>
  <KAlertDialog
    @open-change="
      (open: boolean, d: { returnValue?: unknown }) => {
        if (!open) answer = String(d?.returnValue ?? '取消')
      }
    "
  >
    <KAlertDialogTrigger data-testid="alert-trigger">退出課程</KAlertDialogTrigger>
    <KAlertDialogBackdrop />
    <KAlertDialogContent data-testid="alert">
      <KAlertDialogHeader>
        <KAlertDialogTitle>確定要退出課程？</KAlertDialogTitle>
        <KAlertDialogDescription>退出後進度會保留三十天。</KAlertDialogDescription>
      </KAlertDialogHeader>
      <KAlertDialogFooter>
        <KAlertDialogClose>取消</KAlertDialogClose>
        <KAlertDialogClose data-variant="danger" value="confirm">退出</KAlertDialogClose>
      </KAlertDialogFooter>
    </KAlertDialogContent>
  </KAlertDialog>
  <p data-testid="alert-answer">{{ answer }}</p>
</template>
