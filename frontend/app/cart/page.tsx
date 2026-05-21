'use client';

import { 
  Box, Container, Heading, Text, VStack, HStack, SimpleGrid, Card, 
  Button, Image, Flex, Icon, Separator, IconButton, AspectRatio
} from '@chakra-ui/react';
import { LuTrash, LuMinus, LuPlus, LuArrowRight, LuShoppingCart } from 'react-icons/lu';
import Link from 'next/link';
import { useCart } from '@/utils/cartStore';
import { useEffect, useState } from 'react';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, subtotal } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <Box minH="100vh" bg="bg" />;

  const shipping = cart.length > 0 ? 150 : 0;
  const total = subtotal + shipping;

  return (
    <Box minH="100vh" bg="bg" color="fg" pt={12} pb={24}>
      <Container maxW="container.xl">
        <VStack gap={10} align="stretch">
          <Box>
            <Heading size="3xl" mb={2} fontWeight="black" letterSpacing="tight">SHOPPING CART</Heading>
            <Text color="gray.400" fontSize="lg">Review your hardware selection before deployment.</Text>
          </Box>

          <Separator borderColor="whiteAlpha.200" />

          {cart.length > 0 ? (
            <SimpleGrid columns={{ base: 1, lg: 3 }} gap={12}>
              {/* Cart Items */}
              <VStack gap={6} align="stretch" gridColumn={{ lg: 'span 2' }}>
                {cart.map((item) => (
                  <Card.Root key={item.id} bg="gray.900" borderColor="whiteAlpha.100" variant="elevated" overflow="hidden">
                    <Card.Body p={4}>
                      <Flex gap={6} align="center" direction={{ base: 'column', sm: 'row' }}>
                        <AspectRatio ratio={1} w={{ base: 'full', sm: '120px' }} flexShrink={0}>
                          <Image src={item.image} alt={item.name} borderRadius="lg" />
                        </AspectRatio>
                        <VStack align="start" flex={1} gap={1} w="full">
                          <Heading size="md" color="white">{item.name}</Heading>
                          <Text color="cyan.400" fontWeight="bold">{item.price}</Text>
                          <Text color="gray.500" fontSize="xs">Seller: {item.seller}</Text>
                        </VStack>
                        <HStack gap={4} w={{ base: 'full', sm: 'auto' }} justify="space-between">
                          <HStack bg="black" borderRadius="md" border="1px solid" borderColor="whiteAlpha.200" p={1}>
                            <IconButton size="xs" variant="ghost" aria-label="Decrease" onClick={() => updateQuantity(item.id, -1)}>
                              <LuMinus />
                            </IconButton>
                            <Text px={2} fontWeight="bold" minW="2ch" textAlign="center">{item.quantity}</Text>
                            <IconButton size="xs" variant="ghost" aria-label="Increase" onClick={() => updateQuantity(item.id, 1)}>
                              <LuPlus />
                            </IconButton>
                          </HStack>
                          <IconButton variant="ghost" colorPalette="red" aria-label="Remove" onClick={() => removeFromCart(item.id)}>
                            <LuTrash />
                          </IconButton>
                        </HStack>
                      </Flex>
                    </Card.Body>
                  </Card.Root>
                ))}
              </VStack>

              {/* Summary */}
              <VStack gap={6} align="stretch">
                <Card.Root bg="gray.900" borderColor="whiteAlpha.100" variant="elevated">
                  <Card.Header p={6} borderBottom="1px solid" borderColor="whiteAlpha.100">
                    <Heading size="md">ORDER SUMMARY</Heading>
                  </Card.Header>
                  <Card.Body p={6} gap={4}>
                    <Flex justify="space-between">
                      <Text color="gray.400">Subtotal</Text>
                      <Text fontWeight="bold">R {subtotal.toLocaleString()}</Text>
                    </Flex>
                    <Flex justify="space-between">
                      <Text color="gray.400">Shipping</Text>
                      <Text fontWeight="bold">R {shipping.toLocaleString()}</Text>
                    </Flex>
                    <Separator borderColor="whiteAlpha.100" />
                    <Flex justify="space-between">
                      <Text fontSize="xl" fontWeight="black">Total</Text>
                      <Text fontSize="xl" fontWeight="black" color="cyan.400">R {total.toLocaleString()}</Text>
                    </Flex>
                  </Card.Body>
                  <Card.Footer p={6} pt={0}>
                    <Button asChild colorPalette="cyan" size="xl" w="full" gap={2}>
                      <Link href="/checkout">
                        PROCEED TO CHECKOUT <LuArrowRight />
                      </Link>
                    </Button>
                  </Card.Footer>
                </Card.Root>
                <Button asChild variant="ghost" w="full">
                  <Link href="/products">CONTINUE BROWSING</Link>
                </Button>
              </VStack>
            </SimpleGrid>
          ) : (
            <VStack py={32} gap={6} textAlign="center">
              <Circle size="100px" bg="whiteAlpha.50" mb={4}>
                <Icon as={LuShoppingCart} boxSize={10} color="gray.600" />
              </Circle>
              <Box>
                <Heading size="xl" mb={2}>Your hardware bay is empty</Heading>
                <Text color="gray.500">You haven't selected any components for deployment yet.</Text>
              </Box>
              <Button asChild colorPalette="cyan" size="lg" mt={4}>
                <Link href="/products">BROWSE CATALOG</Link>
              </Button>
            </VStack>
          )}
        </VStack>
      </Container>
    </Box>
  );
}

import { Circle } from '@chakra-ui/react';
