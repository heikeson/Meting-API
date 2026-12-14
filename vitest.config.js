/**
 * 简介：Vitest 测试配置，启用 globals 模式，使测试文件无需显式 import test/expect。
 * 创建时间：2026-12-14 14:36
 * 更新时间：2026-12-14 14:36
 */
import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        globals: true
    }
})
