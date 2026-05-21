'use client';

import { 
  Box, Container, Heading, Text, VStack, SimpleGrid, Card, Button, 
  Image, Badge, AspectRatio, Flex, Icon, Separator, HStack
} from '@chakra-ui/react';
import { LuShoppingCart, LuClock, LuShieldCheck } from 'react-icons/lu';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { PRODUCTS } from '@/utils/mockData';
import { useCart } from '@/utils/cartStore';

export default function ProductDetailPage() {
  const params = useParams();
  const { addToCart } = useCart();
  
  const product = PRODUCTS.find(p => p.id === Number(params.id)) || PRODUCTS[0];

  return (
    <Box minH="100vh" bg="bg" color="fg" pt={12} pb={24}>
      <Container maxW="container.xl">
        <VStack gap={10} align="stretch">
          {/* Breadcrumbs */}
          <HStack gap={2} color="gray.500" fontSize="sm" fontWeight="bold">
            <Link href="/products" style={{ color: 'inherit', textDecoration: 'none' }}>PRODUCTS</Link>
            <Text>/</Text>
            <Text color="cyan.400">{product.category.toUpperCase()}</Text>
            <Text>/</Text>
            <Text color="white">{product.name.toUpperCase()}</Text>
          </HStack>

          <SimpleGrid columns={{ base: 1, lg: 2 }} gap={16}>
            {/* Image Gallery */}
            <VStack gap={4}>
              <AspectRatio ratio={1} w="full" overflow="hidden" borderRadius="xl" border="1px solid" borderColor="whiteAlpha.100">
                <Image src={product.images[0]} alt={product.name} objectFit="cover" />
              </AspectRatio>
              {product.images.length > 1 && (
                <SimpleGrid columns={2} gap={4} w="full">
                  {product.images.map((img, i) => (
                    <AspectRatio key={i} ratio={16 / 9} overflow="hidden" borderRadius="lg" border="1px solid" borderColor="whiteAlpha.100" cursor="pointer" _hover={{ borderColor: 'cyan.400' }}>
                      <Image src={img} alt={`${product.name} ${i}`} objectFit="cover" />
                    </AspectRatio>
                  ))}
                </SimpleGrid>
              )}
            </VStack>

            {/* Product Info */}
            <VStack align="start" gap={8}>
              <Box>
                <Badge colorPalette={product.color} mb={4} variant="subtle" size="lg">{product.status}</Badge>
                <Heading size="4xl" fontWeight="black" letterSpacing="tight" mb={2}>{product.name}</Heading>
                <Text fontSize="3xl" fontWeight="black" color="white">{product.price}</Text>
                <Text mt={2} color="gray.500" fontSize="sm">Seller: <Text as="span" color="cyan.400" fontWeight="bold">{product.seller}</Text></Text>
              </Box>

              <Separator borderColor="whiteAlpha.100" />

              <Text fontSize="lg" color="gray.400" lineHeight="tall">
                {product.longDescription}
              </Text>

              <VStack align="stretch" gap={4} w="full">
                <Heading size="sm" letterSpacing="widest" color="cyan.400">TECHNICAL SPECIFICATIONS</Heading>
                <SimpleGrid columns={2} gap={4}>
                  {product.specs.map((spec, i) => (
                    <Box key={i}>
                      <Text fontSize="xs" fontWeight="bold" color="gray.500">{spec.label.toUpperCase()}</Text>
                      <Text fontWeight="medium" color="white">{spec.value}</Text>
                    </Box>
                  ))}
                </SimpleGrid>
              </VStack>

              <Separator borderColor="whiteAlpha.100" />

              <Flex gap={4} w="full">
                <Button 
                  colorPalette="cyan" 
                  size="xl" 
                  flex={1} 
                  gap={2} 
                  fontSize="lg"
                  disabled={product.status === 'Coming Soon'}
                  onClick={() => addToCart(product)}
                >
                  <LuShoppingCart /> {product.status === 'Made-to-Order' ? 'REQUEST BUILD' : 'ADD TO CART'}
                </Button>
                <Button variant="outline" size="xl" px={8}>
                  WISH LIST
                </Button>
              </Flex>

              <HStack gap={8} pt={4}>
                <HStack gap={2} color="gray.500">
                  <Icon as={LuClock} />
                  <Text fontSize="xs" fontWeight="bold">SHIPS IN 2-3 DAYS</Text>
                </HStack>
                <HStack gap={2} color="gray.500">
                  <Icon as={LuShieldCheck} />
                  <Text fontSize="xs" fontWeight="bold">1 YEAR WARRANTY</Text>
                </HStack>
              </HStack>
            </VStack>
          </SimpleGrid>
        </VStack>
      </Container>
    </Box>
  );
}
