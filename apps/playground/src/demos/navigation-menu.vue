<script setup lang="ts">
import {
  KNavigationMenu,
  KNavigationMenuContent,
  KNavigationMenuIndicator,
  KNavigationMenuItem,
  KNavigationMenuLink,
  KNavigationMenuList,
  KNavigationMenuTrigger,
  KNavigationMenuViewport,
} from "@kiln/navigation-menu"
</script>

<template>
  <KNavigationMenu aria-label="主選單" data-testid="nav">
    <KNavigationMenuList>
      <KNavigationMenuItem value="courses">
        <KNavigationMenuTrigger data-testid="nav-courses">課程</KNavigationMenuTrigger>
        <KNavigationMenuContent>
          <ul>
            <li>
              <KNavigationMenuLink href="#navigation-menu">
                <span>情緒入門</span><span>八週，從命名情緒開始</span>
              </KNavigationMenuLink>
            </li>
            <li>
              <KNavigationMenuLink href="#navigation-menu">
                <span>睡眠練習</span><span>四週，晚上十分鐘</span>
              </KNavigationMenuLink>
            </li>
          </ul>
        </KNavigationMenuContent>
      </KNavigationMenuItem>
      <KNavigationMenuItem value="writing">
        <KNavigationMenuTrigger data-testid="nav-writing">文章</KNavigationMenuTrigger>
        <KNavigationMenuContent>
          <ul>
            <li>
              <KNavigationMenuLink href="#navigation-menu"><span>最新文章</span></KNavigationMenuLink>
            </li>
            <li>
              <KNavigationMenuLink href="#navigation-menu"><span>依主題瀏覽</span></KNavigationMenuLink>
            </li>
          </ul>
        </KNavigationMenuContent>
      </KNavigationMenuItem>
      <KNavigationMenuItem value="about">
        <KNavigationMenuLink href="#navigation-menu" data-testid="nav-about">關於</KNavigationMenuLink>
      </KNavigationMenuItem>
      <KNavigationMenuIndicator data-testid="nav-indicator" />
    </KNavigationMenuList>
    <KNavigationMenuViewport data-testid="nav-viewport" />
  </KNavigationMenu>
</template>
