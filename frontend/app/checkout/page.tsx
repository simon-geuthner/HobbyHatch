'use client';

import { 
  Box, Container, Heading, Text, VStack, HStack, SimpleGrid, Card, 
  Button, Flex, Icon, Separator, Input, Grid, GridItem
} from '@chakra-ui/react';
import { LuShieldCheck, LuCreditCard, LuTruck, LuArrowLeft } from 'react-icons/lu';
import Link from 'next/link';

export default function CheckoutPage() {
  return (
    <Box minH="100vh" bg="bg" color="fg" pt={12} pb={24}>
      <Container maxW="container.xl">
        <VStack gap={10} align="stretch">
          <VStack align="start" gap={4}>
            <Button asChild variant="ghost" size="sm" gap={2} p={0} _hover={{ bg: 'transparent', color: 'cyan.400' }}>
              <Link href="/cart">
                <LuArrowLeft /> BACK TO CART
              </Link>
            </Button>
            <Box>
              <Heading size="3xl" fontWeight="black" letterSpacing="tight">CHECKOUT</Heading>
              <Text color="gray.400" fontSize="lg">Secure your hardware deployment.</Text>
            </Box>
          </VStack>

          <Separator borderColor="whiteAlpha.200" />

          <SimpleGrid columns={{ base: 1, lg: 3 }} gap={12}>
            {/* Forms */}
            <VStack gap={8} align="stretch" gridColumn={{ lg: 'span 2' }}>
              {/* Shipping Information */}
              <Card.Root bg="gray.900" borderColor="whiteAlpha.100" variant="elevated">
                <Card.Header p={6} borderBottom="1px solid" borderColor="whiteAlpha.100">
                  <HStack gap={3}>
                    <Icon as={LuTruck} color="cyan.400" />
                    <Heading size="md">SHIPPING INFORMATION</Heading>
                  </HStack>
                </Card.Header>
                <Card.Body p={6}>
                  <Grid templateColumns="repeat(2, 1fr)" gap={6}>
                    <GridItem colSpan={1}>
                      <Text mb={2} fontWeight="bold" fontSize="xs" color="gray.500">FIRST NAME</Text>
                      <Input placeholder="John" bg="black" border="none" _focus={{ ring: 1, ringColor: 'cyan.500' }} />
                    </GridItem>
                    <GridItem colSpan={1}>
                      <Text mb={2} fontWeight="bold" fontSize="xs" color="gray.500">LAST NAME</Text>
                      <Input placeholder="Doe" bg="black" border="none" _focus={{ ring: 1, ringColor: 'cyan.500' }} />
                    </GridItem>
                    <GridItem colSpan={2}>
                      <Text mb={2} fontWeight="bold" fontSize="xs" color="gray.500">STREET ADDRESS</Text>
                      <Input placeholder="123 Innovation Drive" bg="black" border="none" _focus={{ ring: 1, ringColor: 'cyan.500' }} />
                    </GridItem>
                    <GridItem colSpan={1}>
                      <Text mb={2} fontWeight="bold" fontSize="xs" color="gray.500">CITY</Text>
                      <Input placeholder="Cape Town" bg="black" border="none" _focus={{ ring: 1, ringColor: 'cyan.500' }} />
                    </GridItem>
                    <GridItem colSpan={1}>
                      <Text mb={2} fontWeight="bold" fontSize="xs" color="gray.500">POSTAL CODE</Text>
                      <Input placeholder="8001" bg="black" border="none" _focus={{ ring: 1, ringColor: 'cyan.500' }} />
                    </GridItem>
                  </Grid>
                </Card.Body>
              </Card.Root>

              {/* Payment Method */}
              <Card.Root bg="gray.900" borderColor="whiteAlpha.100" variant="elevated">
                <Card.Header p={6} borderBottom="1px solid" borderColor="whiteAlpha.100">
                  <HStack gap={3}>
                    <Icon as={LuCreditCard} color="purple.400" />
                    <Heading size="md">PAYMENT METHOD</Heading>
                  </HStack>
                </Card.Header>
                <Card.Body p={6}>
                  <VStack align="stretch" gap={6}>
                    <Text fontSize="sm" color="gray.400">
                      As per the mission requirements, all data is stored locally. No actual payment will be processed.
                    </Text>
                    <Box border="1px solid" borderColor="cyan.500" p={4} borderRadius="lg" bg="cyan.950">
                      <HStack gap={4}>
                        <Icon as={LuShieldCheck} boxSize={6} color="cyan.400" />
                        <Box>
                          <Text fontWeight="bold">Local Store Credit / Simulation</Text>
                          <Text fontSize="xs">Transaction will be simulated for this demo.</Text>
                        </Box>
                      </HStack>
                    </Box>
                  </VStack>
                </Card.Body>
              </Card.Root>
            </VStack>

            {/* Order Review */}
            <VStack gap={6} align="stretch">
              <Card.Root bg="gray.900" borderColor="whiteAlpha.100" variant="elevated">
                <Card.Header p={6} borderBottom="1px solid" borderColor="whiteAlpha.100">
                  <Heading size="md">ORDER REVIEW</Heading>
                </Card.Header>
                <Card.Body p={6} gap={4}>
                  <Flex justify="space-between">
                    <Text color="gray.400">Items (1)</Text>
                    <Text fontWeight="bold">R 2,499.00</Text>
                  </Flex>
                  <Flex justify="space-between">
                    <Text color="gray.400">Shipping</Text>
                    <Text fontWeight="bold">R 150.00</Text>
                  </Flex>
                  <Separator borderColor="whiteAlpha.100" />
                  <Flex justify="space-between">
                    <Text fontSize="xl" fontWeight="black">Total</Text>
                    <Text fontSize="xl" fontWeight="black" color="cyan.400">R 2,649.00</Text>
                  </Flex>
                </Card.Body>
                <Card.Footer p={6} pt={0}>
                  <Button asChild colorPalette="cyan" size="xl" w="full" gap={2} fontWeight="black">
                    <Link href="/order-success">
                      CONFIRM & DEPLOY ORDER
                    </Link>
                  </Button>
                </Card.Footer>
              </Card.Root>
            </VStack>
          </SimpleGrid>
        </VStack>
      </Container>
    </Box>
  );
}
