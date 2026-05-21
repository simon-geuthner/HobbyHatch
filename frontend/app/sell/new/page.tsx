'use client';

import { 
  Box, Container, Heading, Text, VStack, Button, Input, Textarea, 
  SimpleGrid, Flex, Icon, Separator, Field, NumberInput
} from '@chakra-ui/react';
import { LuArrowLeft, LuUpload, LuSave } from 'react-icons/lu';
import Link from 'next/link';

export default function NewProductPage() {
  return (
    <Box minH="100vh" bg="bg" color="fg" pt={12} pb={24}>
      <Container maxW="container.md">
        <VStack gap={10} align="stretch">
          {/* Header */}
          <VStack align="start" gap={4}>
            <Button asChild variant="ghost" size="sm" gap={2} p={0} _hover={{ bg: 'transparent', color: 'cyan.400' }}>
              <Link href="/sell">
                <LuArrowLeft /> BACK TO DASHBOARD
              </Link>
            </Button>
            <Box>
              <Heading size="3xl" fontWeight="black" letterSpacing="tight">LIST NEW HARDWARE</Heading>
              <Text color="gray.400">Provide technical specifications and pricing for your new product.</Text>
            </Box>
          </VStack>

          <Separator borderColor="whiteAlpha.200" />

          {/* Form */}
          <Card.Root bg="gray.900" borderColor="whiteAlpha.100">
            <Card.Body p={8}>
              <VStack gap={8} align="stretch">
                {/* Image Upload Placeholder */}
                <Box 
                  border="2px dashed" 
                  borderColor="whiteAlpha.200" 
                  borderRadius="xl" 
                  p={12} 
                  textAlign="center"
                  _hover={{ borderColor: 'cyan.400', bg: 'whiteAlpha.50' }}
                  cursor="pointer"
                  transition="all 0.2s"
                >
                  <VStack gap={2}>
                    <Icon as={LuUpload} boxSize={10} color="gray.500" />
                    <Text fontWeight="bold">Click to upload product imagery</Text>
                    <Text fontSize="xs" color="gray.500">Supports JPG, PNG, WEBP (Max 5MB)</Text>
                  </VStack>
                </Box>

                <SimpleGrid columns={1} gap={6}>
                  <Box>
                    <Text mb={2} fontWeight="bold" fontSize="sm" color="cyan.400">PRODUCT NAME</Text>
                    <Input placeholder="e.g. Neural-Sync Audio Controller" bg="black" border="none" _focus={{ ring: 1, ringColor: 'cyan.500' }} />
                  </Box>

                  <Box>
                    <Text mb={2} fontWeight="bold" fontSize="sm" color="cyan.400">DESCRIPTION</Text>
                    <Textarea placeholder="Detailed technical specifications..." bg="black" border="none" minH="150px" _focus={{ ring: 1, ringColor: 'cyan.500' }} />
                  </Box>

                  <SimpleGrid columns={2} gap={6}>
                    <Box>
                      <Text mb={2} fontWeight="bold" fontSize="sm" color="cyan.400">PRICE (ZAR)</Text>
                      <Input type="number" placeholder="0.00" bg="black" border="none" _focus={{ ring: 1, ringColor: 'cyan.500' }} />
                    </Box>
                    <Box>
                      <Text mb={2} fontWeight="bold" fontSize="sm" color="cyan.400">INITIAL STOCK</Text>
                      <Input type="number" placeholder="0" bg="black" border="none" _focus={{ ring: 1, ringColor: 'cyan.500' }} />
                    </Box>
                  </SimpleGrid>

                  <Box>
                    <Text mb={2} fontWeight="bold" fontSize="sm" color="cyan.400">CATEGORY</Text>
                    <Input placeholder="e.g. Robotics, IoT, Audio" bg="black" border="none" _focus={{ ring: 1, ringColor: 'cyan.500' }} />
                  </Box>

                  <Box>
                    <Text mb={2} fontWeight="bold" fontSize="sm" color="cyan.400">ESTIMATED CREATION TIME (FOR MADE-TO-ORDER)</Text>
                    <Input placeholder="e.g. 2-3 weeks" bg="black" border="none" _focus={{ ring: 1, ringColor: 'cyan.500' }} />
                  </Box>
                </SimpleGrid>

                <Separator borderColor="whiteAlpha.100" />

                <Flex justify="end" gap={4}>
                  <Button asChild variant="ghost">
                    <Link href="/sell">CANCEL</Link>
                  </Button>
                  <Button asChild colorPalette="cyan" size="lg" gap={2} px={8}>
                    <Link href="/sell">
                      <LuSave /> PUBLISH LISTING
                    </Link>
                  </Button>
                </Flex>
              </VStack>
            </Card.Body>
          </Card.Root>
        </VStack>
      </Container>
    </Box>
  );
}

import { Card } from '@chakra-ui/react';
