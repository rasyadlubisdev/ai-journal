import { Feather } from '@tamagui/lucide-icons'
import React from 'react'
import { Text, XStack, YStack } from 'tamagui'

export default function Logo({ hasStack = false }: { hasStack?: boolean }) {
    return (
        <YStack gap='$3' style={{ alignItems: 'center' }} mb='$4'>
            <XStack
                bg='$purple10'
                p='$3'
                style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 16,
                }}
            >
                <Feather color='white' size={32} />
            </XStack>
            {hasStack && (
                <Text fontSize={24} fontWeight='700' color='$color'>
                    AI Journal
                </Text>
            )}
        </YStack>
    )
}