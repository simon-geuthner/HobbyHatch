'use client';

import { Box, Container, Heading, Text, VStack, SimpleGrid, Card, Button, Image, Badge, AspectRatio, Flex, Icon } from '@chakra-ui/react';
import { LuCpu, LuZap, LuMicroscope } from 'react-icons/lu';
import Link from 'next/link';
import { PRODUCTS } from '@/utils/mockData';

export default function Home() {
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <Box minH="100vh" bg="bg" color="fg" transition="background 0.5s ease-in-out, color 0.5s ease-in-out">
      {/* Hero Section */}
      <Box 
        position="relative" 
        h="70vh" 
        overflow="hidden"
        _after={{
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          w: 'full',
          h: 'full',
          bg: 'rgba(0,0,0,0.6)',
          zIndex: 1
        }}
      >
        <Image 
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000" 
          alt="Electronics Workshop"
          objectFit="cover"
          w="full"
          h="full"
        />
        <Container 
          maxW="container.xl" 
          position="absolute" 
          top="50%" 
          left="50%" 
          transform="translate(-50%, -50%)" 
          zIndex={2}
          textAlign="center"
        >
          <VStack gap={6}>
            <Badge colorPalette="cyan" variant="solid" px={3} py={1} borderRadius="full" fontSize="sm">
              ELECTRONICS • ROBOTICS • DIY
            </Badge>
            <Heading size="4xl" fontWeight="black" letterSpacing="tight" color="white" textShadow="0 2px 10px rgba(0,0,0,0.5)">
              HobbyHatch
            </Heading>
            <Text fontSize="2xl" maxW="3xl" color="whiteAlpha.900" fontWeight="medium">
              The premium marketplace for high-performance handmade electronics and custom hardware.
            </Text>
            <Flex gap={4} mt={4}>
              <Button asChild size="xl" colorPalette="cyan" variant="solid" px={8}>
                <Link href="/products">Browse Inventory</Link>
              </Button>
              <Button asChild size="xl" variant="outline" color="white" borderColor="white" _hover={{ bg: 'whiteAlpha.200' }} px={8}>
                <Link href="/products/1">Custom Request</Link>
              </Button>
            </Flex>
          </VStack>
        </Container>
      </Box>

      {/* Main Content */}
      <Container maxW="container.xl" py={24}>
        <VStack gap={16} align="stretch">
          <Box textAlign="center">
            <Heading size="2xl" mb={4}>Featured Specialized Gear</Heading>
            <Text fontSize="lg" color="gray.400">Discover hand-crafted innovation from our top engineering hobbyists.</Text>
          </Box>

          <SimpleGrid columns={{ base: 1, md: 3 }} gap={10}>
            {featuredProducts.map((product) => (
              <Card.Root key={product.id} asChild overflow="hidden" variant="elevated" bg="gray.900" borderColor={`${product.color}.900`} cursor="pointer" transition="transform 0.2s" _hover={{ transform: 'translateY(-4px)' }}>
                <Link href={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
                  <AspectRatio ratio={16 / 10}>
                    <Image 
                      src={product.image} 
                      alt={product.name} 
                    />
                  </AspectRatio>
                  <Card.Body gap={3} p={6}>
                    <Flex justify="space-between" align="center">
                      <Badge colorPalette={product.color} variant="subtle">{product.status}</Badge>
                      <Text fontWeight="bold" fontSize="lg" color={`${product.color}.400`}>{product.price}</Text>
                    </Flex>
                    <Card.Title color="white" letterSpacing="tight">{product.name}</Card.Title>
                    <Card.Description color="gray.400">
                      {product.description}
                    </Card.Description>
                  </Card.Body>
                  <Card.Footer p={6} pt={0}>
                    <Button w="full" colorPalette={product.color} variant="solid">View Specs</Button>
                  </Card.Footer>
                </Link>
              </Card.Root>
            ))}
          </SimpleGrid>
        </VStack>
      </Container>

      {/* Feature Section */}
      <Box bg="gray.950" py={24}>
        <Container maxW="container.xl">
          <SimpleGrid columns={{ base: 1, md: 3 }} gap={12}>
            <VStack align="start" gap={4}>
              <Icon as={LuCpu} boxSize={8} color="cyan.400" />
              <Heading size="lg" color="white">Expert Engineering</Heading>
              <Text color="gray.400">Every product is hand-assembled and tested by experienced electronics hobbyists.</Text>
            </VStack>
            <VStack align="start" gap={4}>
              <Icon as={LuZap} boxSize={8} color="purple.400" />
              <Heading size="lg" color="white">Custom Modifications</Heading>
              <Text color="gray.400">Directly message sellers to request hardware mods or custom firmware versions.</Text>
            </VStack>
            <VStack align="start" gap={4}>
              <Icon as={LuMicroscope} boxSize={8} color="green.400" />
              <Heading size="lg" color="white">Quality Components</Heading>
              <Text color="gray.400">We prioritize genuine parts and high-quality PCBs to ensure long-term reliability.</Text>
            </VStack>
          </SimpleGrid>
        </Container>
      </Box>
    </Box>
  );
}
