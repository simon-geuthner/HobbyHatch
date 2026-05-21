'use client';

import { Flex, Link, Button, HStack, Heading, Container, Box, IconButton, Badge } from '@chakra-ui/react';
import NextLink from 'next/link';
import { LuShoppingCart } from 'react-icons/lu';
import { useCart } from '@/utils/cartStore';
import { useEffect, useState } from 'react';
import { AuthModal } from './AuthModal';

const Navbar = () => {
  const { itemCount } = useCart();
  const [mounted, setMounted] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <Box as="nav" bg="bg" borderBottom="1px solid" borderColor="whiteAlpha.200" py={4} position="sticky" top={0} zIndex={100} backdropFilter="blur(10px)">
        <Container maxW="container.xl">
          <Flex justify="space-between" align="center">
            <Link asChild variant="plain" _hover={{ textDecoration: 'none' }}>
              <NextLink href="/">
                <Heading size="lg" cursor="pointer" color="cyan.400" fontWeight="black" letterSpacing="tighter">
                  HOBBYHATCH
                </Heading>
              </NextLink>
            </Link>

            <HStack gap={8}>
              <Link asChild fontWeight="bold" fontSize="sm" color="whiteAlpha.800" _hover={{ color: 'cyan.400', textDecoration: 'none' }}>
                <NextLink href="/products">BROWSE</NextLink>
              </Link>
              <Link asChild fontWeight="bold" fontSize="sm" color="whiteAlpha.800" _hover={{ color: 'cyan.400', textDecoration: 'none' }}>
                <NextLink href="/products">CATEGORIES</NextLink>
              </Link>
              <Link asChild fontWeight="bold" fontSize="sm" color="whiteAlpha.800" _hover={{ color: 'cyan.400', textDecoration: 'none' }}>
                <NextLink href="/sell">SELL</NextLink>
              </Link>
              <Box position="relative">
                <IconButton asChild variant="ghost" color="whiteAlpha.800" _hover={{ color: 'cyan.400' }} aria-label="Cart">
                  <NextLink href="/cart">
                    <LuShoppingCart />
                  </NextLink>
                </IconButton>
                {mounted && itemCount > 0 && (
                  <Badge 
                    position="absolute" 
                    top="-1px" 
                    right="-1px" 
                    colorPalette="cyan" 
                    variant="solid" 
                    borderRadius="full" 
                    size="sm"
                    minW="18px"
                    textAlign="center"
                  >
                    {itemCount}
                  </Badge>
                )}
              </Box>
              <Button variant="solid" colorPalette="cyan" size="sm" fontWeight="bold" onClick={() => setAuthOpen(true)}>
                LOGIN
              </Button>
            </HStack>
          </Flex>
        </Container>
      </Box>

      <AuthModal open={authOpen} onOpenChange={setAuthOpen} />
    </>
  );
};

export default Navbar;
