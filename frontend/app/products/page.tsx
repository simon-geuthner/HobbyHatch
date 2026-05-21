'use client';

import { 
  Box, Container, Heading, Text, SimpleGrid, Card, Button, Image, 
  Badge, AspectRatio, Flex, Input, HStack, VStack, Separator 
} from '@chakra-ui/react';
import { LuSearch } from 'react-icons/lu';
import { InputGroup } from '@/components/ui/input-group';
import Link from 'next/link';
import { useState } from 'react';
import { PRODUCTS, CATEGORIES } from '@/utils/mockData';
import { useCart } from '@/utils/cartStore';

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const { addToCart } = useCart();

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || p.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <Box minH="100vh" bg="bg" color="fg" pt={12} pb={24}>
      <Container maxW="container.xl">
        <VStack gap={10} align="stretch">
          <Box>
            <Heading size="3xl" mb={2} fontWeight="black" letterSpacing="tight">BROWSE INVENTORY</Heading>
            <Text color="gray.400" fontSize="lg">High-precision hardware for serious hobbyists.</Text>
          </Box>

          <Separator borderColor="whiteAlpha.200" />

          {/* Filters & Search */}
          <Flex gap={4} direction={{ base: 'column', lg: 'row' }} align={{ lg: 'center' }}>
            <Box flex={1}>
              <InputGroup startElement={<LuSearch color="gray" />} w="full">
                <Input 
                  placeholder="Search technical specs..." 
                  bg="gray.900" 
                  border="1px solid"
                  borderColor="whiteAlpha.100"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  _focus={{ borderColor: 'cyan.500', bg: 'black' }}
                />
              </InputGroup>
            </Box>
            <HStack gap={2} overflowX="auto" pb={{ base: 2, lg: 0 }}>
              {CATEGORIES.map(cat => (
                <Button 
                  key={cat} 
                  size="sm" 
                  variant={cat === category ? 'solid' : 'outline'} 
                  colorPalette={cat === category ? 'cyan' : 'gray'}
                  onClick={() => setCategory(cat)}
                >
                  {cat.toUpperCase()}
                </Button>
              ))}
            </HStack>
          </Flex>

          {/* Product Grid */}
          <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap={8}>
            {filteredProducts.map((product) => (
              <Card.Root key={product.id} overflow="hidden" variant="elevated" bg="gray.900" borderColor="whiteAlpha.100" _hover={{ borderColor: `${product.color}.500` }} transition="border-color 0.2s">
                <Link href={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
                  <AspectRatio ratio={16 / 10}>
                    <Image 
                      src={product.image} 
                      alt={product.name} 
                      transition="transform 0.5s ease-in-out"
                      _hover={{ transform: 'scale(1.1)' }}
                    />
                  </AspectRatio>
                </Link>
                <Card.Body gap={3} p={6}>
                  <Flex justify="space-between" align="center">
                    <Badge colorPalette={product.color} variant="subtle">{product.status}</Badge>
                    <Text color="whiteAlpha.600" fontSize="2xs" fontWeight="black" letterSpacing="widest">{product.category.toUpperCase()}</Text>
                  </Flex>
                  <Link href={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
                    <Card.Title color="white" fontWeight="bold" letterSpacing="tight" _hover={{ color: 'cyan.400' }}>{product.name}</Card.Title>
                  </Link>
                  <Text fontWeight="black" fontSize="2xl" color="white">
                    {product.price}
                  </Text>
                </Card.Body>
                <Card.Footer p={6} pt={0}>
                  <Button 
                    w="full" 
                    colorPalette={product.color} 
                    variant={product.status === 'Coming Soon' ? 'outline' : 'solid'} 
                    disabled={product.status === 'Coming Soon'}
                    onClick={() => product.status !== 'Coming Soon' && addToCart(product)}
                  >
                    {product.status === 'Coming Soon' ? 'STAY TUNED' : product.status === 'Made-to-Order' ? 'REQUEST BUILD' : 'ADD TO CART'}
                  </Button>
                </Card.Footer>
              </Card.Root>
            ))}
          </SimpleGrid>

          {filteredProducts.length === 0 && (
            <VStack py={20} gap={4}>
              <Text fontSize="xl" fontWeight="bold" color="gray.500">No hardware found matching your criteria.</Text>
              <Button variant="ghost" onClick={() => { setSearch(''); setCategory('All'); }}>CLEAR FILTERS</Button>
            </VStack>
          )}
        </VStack>
      </Container>
    </Box>
  );
}
