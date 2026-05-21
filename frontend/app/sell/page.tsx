'use client';

import { 
  Box, Container, Heading, Text, VStack, SimpleGrid, Card, Button, 
  Table, Badge, Flex, Icon, Separator, HStack, IconButton
} from '@chakra-ui/react';
import { LuPlus, LuPencil, LuTrash, LuTrendingUp, LuPackage, LuMessageSquare } from 'react-icons/lu';
import Link from 'next/link';

const SELLER_PRODUCTS = [
  {
    id: 1,
    name: 'Neural-Sync Audio Controller',
    stock: 5,
    price: 'R 2,499.00',
    status: 'Active',
    sales: 12
  },
  {
    id: 2,
    name: 'Hexa-Core Crawler Kit',
    stock: 0,
    price: 'R 5,999.00',
    status: 'Made-to-Order',
    sales: 8
  },
  {
    id: 3,
    name: 'Eco-Link Sensor Array',
    stock: 2,
    price: 'R 1,250.00',
    status: 'Active',
    sales: 24
  }
];

export default function SellerDashboard() {
  return (
    <Box minH="100vh" bg="bg" color="fg" pt={12} pb={24}>
      <Container maxW="container.xl">
        <VStack gap={10} align="stretch">
          {/* Header */}
          <Flex justify="space-between" align="end">
            <Box>
              <Heading size="3xl" mb={2} fontWeight="black" letterSpacing="tight">SELLER DASHBOARD</Heading>
              <Text color="gray.400" fontSize="lg">Manage your high-performance hardware inventory.</Text>
            </Box>
            <Button asChild colorPalette="cyan" size="lg" gap={2}>
              <Link href="/sell/new">
                <LuPlus /> ADD NEW PRODUCT
              </Link>
            </Button>
          </Flex>

          <Separator borderColor="whiteAlpha.200" />

          {/* Stats Overview */}
          <SimpleGrid columns={{ base: 1, md: 3 }} gap={6}>
            <Card.Root bg="gray.900" borderColor="whiteAlpha.100" variant="elevated">
              <Card.Body p={6}>
                <HStack gap={4}>
                  <Icon as={LuTrendingUp} boxSize={8} color="cyan.400" />
                  <Box>
                    <Text fontSize="sm" color="gray.400" fontWeight="bold">TOTAL REVENUE</Text>
                    <Heading size="xl">R 84,238.00</Heading>
                  </Box>
                </HStack>
              </Card.Body>
            </Card.Root>
            <Card.Root bg="gray.900" borderColor="whiteAlpha.100" variant="elevated">
              <Card.Body p={6}>
                <HStack gap={4}>
                  <Icon as={LuPackage} boxSize={8} color="purple.400" />
                  <Box>
                    <Text fontSize="sm" color="gray.400" fontWeight="bold">ACTIVE ORDERS</Text>
                    <Heading size="xl">7 Pending</Heading>
                  </Box>
                </HStack>
              </Card.Body>
            </Card.Root>
            <Card.Root bg="gray.900" borderColor="whiteAlpha.100" variant="elevated">
              <Card.Body p={6}>
                <HStack gap={4}>
                  <Icon as={LuMessageSquare} boxSize={8} color="green.400" />
                  <Box>
                    <Text fontSize="sm" color="gray.400" fontWeight="bold">MESSAGES</Text>
                    <Heading size="xl">3 Unread</Heading>
                  </Box>
                </HStack>
              </Card.Body>
            </Card.Root>
          </SimpleGrid>

          {/* Inventory Table */}
          <Card.Root bg="gray.900" borderColor="whiteAlpha.100" variant="elevated" overflow="hidden">
            <Card.Header p={6} borderBottom="1px solid" borderColor="whiteAlpha.100">
              <Heading size="md">INVENTORY MANAGEMENT</Heading>
            </Card.Header>
            <Card.Body p={0}>
              <Table.Root size="md" variant="line">
                <Table.Header bg="blackAlpha.400">
                  <Table.Row>
                    <Table.ColumnHeader color="whiteAlpha.600">PRODUCT NAME</Table.ColumnHeader>
                    <Table.ColumnHeader color="whiteAlpha.600">STATUS</Table.ColumnHeader>
                    <Table.ColumnHeader color="whiteAlpha.600">STOCK</Table.ColumnHeader>
                    <Table.ColumnHeader color="whiteAlpha.600">PRICE</Table.ColumnHeader>
                    <Table.ColumnHeader color="whiteAlpha.600">SALES</Table.ColumnHeader>
                    <Table.ColumnHeader color="whiteAlpha.600" textAlign="right">ACTIONS</Table.ColumnHeader>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {SELLER_PRODUCTS.map((product) => (
                    <Table.Row key={product.id} _hover={{ bg: 'whiteAlpha.50' }}>
                      <Table.Cell fontWeight="bold">{product.name}</Table.Cell>
                      <Table.Cell>
                        <Badge colorPalette={product.status === 'Active' ? 'green' : 'purple'}>
                          {product.status.toUpperCase()}
                        </Badge>
                      </Table.Cell>
                      <Table.Cell>{product.stock}</Table.Cell>
                      <Table.Cell>{product.price}</Table.Cell>
                      <Table.Cell>{product.sales}</Table.Cell>
                      <Table.Cell textAlign="right">
                        <HStack gap={2} justify="end">
                          <IconButton size="sm" variant="ghost" colorPalette="blue" aria-label="Edit">
                            <LuPencil />
                          </IconButton>
                          <IconButton size="sm" variant="ghost" colorPalette="red" aria-label="Delete">
                            <LuTrash />
                          </IconButton>
                        </HStack>
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Root>
            </Card.Body>
          </Card.Root>
        </VStack>
      </Container>
    </Box>
  );
}
