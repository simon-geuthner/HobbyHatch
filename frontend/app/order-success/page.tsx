'use client';

import { Box, Container, Heading, Text, VStack, Button, Icon, Circle } from '@chakra-ui/react';
import { LuCheck, LuArrowRight, LuPackage } from 'react-icons/lu';
import Link from 'next/link';

export default function OrderSuccessPage() {
  return (
    <Box minH="100vh" bg="bg" color="fg" py={32}>
      <Container maxW="container.md">
        <VStack gap={8} textAlign="center">
          <Circle size="100px" bg="cyan.500" color="black">
            <Icon as={LuCheck} boxSize={12} />
          </Circle>
          
          <Box>
            <Heading size="4xl" fontWeight="black" mb={4}>DEPLOYMENT SUCCESSFUL</Heading>
            <Text fontSize="xl" color="gray.400">
              Your order **#HH-8429** has been successfully placed and is being prepared for shipment.
            </Text>
          </Box>

          <Card.Root bg="gray.900" borderColor="whiteAlpha.100" w="full" variant="elevated">
            <Card.Body p={8}>
              <VStack gap={4} align="stretch">
                <Flex justify="space-between">
                  <Text color="gray.500">Order Reference:</Text>
                  <Text fontWeight="bold">HH-8429-2026</Text>
                </Flex>
                <Flex justify="space-between">
                  <Text color="gray.500">Estimated Delivery:</Text>
                  <Text fontWeight="bold">May 24, 2026</Text>
                </Flex>
                <Separator borderColor="whiteAlpha.100" />
                <VStack align="start" gap={2}>
                  <HStack gap={2} color="cyan.400">
                    <Icon as={LuPackage} />
                    <Text fontWeight="bold">What happens next?</Text>
                  </HStack>
                  <Text fontSize="sm" color="gray.400" textAlign="left">
                    Our engineering team is hand-assembling your gear. You will receive an email notification once the hardware passes our quality control tests and is shipped.
                  </Text>
                </VStack>
              </VStack>
            </Card.Body>
          </Card.Root>

          <HStack gap={4}>
            <Button asChild colorPalette="cyan" size="lg" gap={2}>
              <Link href="/products">
                BROWSE MORE <LuArrowRight />
              </Link>
            </Button>
            <Button variant="outline" size="lg">VIEW ORDER HISTORY</Button>
          </HStack>
        </VStack>
      </Container>
    </Box>
  );
}

import { Card, Flex, Separator, HStack } from '@chakra-ui/react';
