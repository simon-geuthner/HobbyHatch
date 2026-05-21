'use client';

import { 
  Box, Button, Flex, Heading, Input, Text, VStack, 
  Dialog, Field, Separator
} from '@chakra-ui/react';
import { useState } from 'react';

interface AuthModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const AuthModal = ({ open, onOpenChange }: AuthModalProps) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <Dialog.Root open={open} onOpenChange={(e) => onOpenChange(e.open)}>
      <Dialog.Content bg="gray.900" borderColor="whiteAlpha.100" p={8}>
        <Dialog.Header p={0} mb={6}>
          <Heading size="2xl" fontWeight="black" letterSpacing="tight">
            {isLogin ? 'SYSTEM ACCESS' : 'CREATE OPERATOR ID'}
          </Heading>
          <Text color="gray.500" mt={2}>
            {isLogin ? 'Enter your credentials to manage deployments.' : 'Register a new ID on the HobbyHatch network.'}
          </Text>
        </Dialog.Header>

        <Dialog.Body p={0} mb={8}>
          <VStack gap={6} align="stretch">
            {!isLogin && (
              <Box>
                <Text mb={2} fontWeight="bold" fontSize="xs" color="cyan.400">EMAIL ADDRESS</Text>
                <Input type="email" placeholder="operator@hobbyhatch.io" bg="black" border="none" _focus={{ ring: 1, ringColor: 'cyan.500' }} />
              </Box>
            )}
            <Box>
              <Text mb={2} fontWeight="bold" fontSize="xs" color="cyan.400">OPERATOR USERNAME</Text>
              <Input placeholder="tech_lead_01" bg="black" border="none" _focus={{ ring: 1, ringColor: 'cyan.500' }} />
            </Box>
            <Box>
              <Text mb={2} fontWeight="bold" fontSize="xs" color="cyan.400">SECURITY PASSPHRASE</Text>
              <Input type="password" placeholder="••••••••" bg="black" border="none" _focus={{ ring: 1, ringColor: 'cyan.500' }} />
            </Box>
          </VStack>
        </Dialog.Body>

        <Dialog.Footer p={0} flexDirection="column" gap={4}>
          <Button colorPalette="cyan" size="xl" w="full" fontWeight="black" onClick={() => onOpenChange(false)}>
            {isLogin ? 'AUTHORIZE ACCESS' : 'INITIALIZE ID'}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "DON'T HAVE AN ID? REGISTER" : 'ALREADY HAVE AN ID? LOGIN'}
          </Button>
        </Dialog.Footer>

        <Dialog.CloseTrigger color="white" />
      </Dialog.Content>
    </Dialog.Root>
  );
};
