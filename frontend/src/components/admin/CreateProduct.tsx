import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { 
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Alert,
  FormHelperText
} from '@mui/material';
import { productsAPI } from '../../services/api';

interface CreateProductProps {
  onProductCreated?: () => void;
}

interface ProductFormData {
  name: string;
  description: string;
  price: number;
  stockQuantity: number;
  imageUrl: string;
  category: string;
  active: boolean;
}

const CreateProduct: React.FC<CreateProductProps> = ({ onProductCreated }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm<ProductFormData>({
    defaultValues: {
      active: true,
    },
  });

  const onSubmit = async (data: ProductFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      const productData = {
        ...data,
        price: Number(data.price),
        stockQuantity: Number(data.stockQuantity),
      };

      await productsAPI.createProduct(productData);
      setSubmitSuccess(true);
      reset();
      
      // Call the callback to refresh products list
      if (onProductCreated) {
        onProductCreated();
      }
      
      // Clear success message after 3 seconds
      setTimeout(() => setSubmitSuccess(false), 3000);
    } catch (error) {
      console.error('Error creating product:', error);
      setSubmitError('Failed to create product. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const categories = [
    'Electronics',
    'Clothing',
    'Sports',
    'Books',
    'Home & Garden',
    'Toys',
    'Beauty',
    'Automotive'
  ];

  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
        <Typography variant="h4" component="h2" gutterBottom textAlign="center">
          Create New Product
        </Typography>
        
        {submitSuccess && (
          <Alert severity="success" sx={{ mb: 3 }}>
            Product created successfully!
          </Alert>
        )}

        {submitError && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {submitError}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 3 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <TextField
              fullWidth
              label="Product Name"
              required
              {...register('name', { 
                required: 'Product name is required',
                minLength: { value: 2, message: 'Product name must be at least 2 characters' }
              })}
              error={!!errors.name}
              helperText={errors.name?.message}
            />

            <TextField
              fullWidth
              label="Description"
              required
              multiline
              rows={4}
              {...register('description', { 
                required: 'Description is required',
                minLength: { value: 10, message: 'Description must be at least 10 characters' }
              })}
              error={!!errors.description}
              helperText={errors.description?.message}
            />

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Box sx={{ flex: 1, minWidth: '200px' }}>
                <TextField
                  fullWidth
                  label="Price"
                  required
                  type="number"
                  inputProps={{ step: 0.01, min: 0 }}
                  {...register('price', { 
                    required: 'Price is required',
                    min: { value: 0.01, message: 'Price must be greater than 0' }
                  })}
                  error={!!errors.price}
                  helperText={errors.price?.message}
                />
              </Box>

              <Box sx={{ flex: 1, minWidth: '200px' }}>
                <TextField
                  fullWidth
                  label="Stock Quantity"
                  required
                  type="number"
                  inputProps={{ min: 0 }}
                  {...register('stockQuantity', { 
                    required: 'Stock quantity is required',
                    min: { value: 0, message: 'Stock quantity cannot be negative' }
                  })}
                  error={!!errors.stockQuantity}
                  helperText={errors.stockQuantity?.message}
                />
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Box sx={{ flex: 1, minWidth: '200px' }}>
                <FormControl fullWidth required error={!!errors.category}>
                  <InputLabel>Category</InputLabel>
                  <Controller
                    name="category"
                    control={control}
                    rules={{ required: 'Category is required' }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        label="Category"
                      >
                        {categories.map((category) => (
                          <MenuItem key={category} value={category}>
                            {category}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                  {errors.category && (
                    <FormHelperText>{errors.category.message}</FormHelperText>
                  )}
                </FormControl>
              </Box>

              <Box sx={{ flex: 1, minWidth: '200px' }}>
                <TextField
                  fullWidth
                  label="Image URL"
                  placeholder="https://example.com/image.jpg"
                  {...register('imageUrl', {
                    pattern: {
                      value: /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif)$/i,
                      message: 'Please enter a valid image URL'
                    }
                  })}
                  error={!!errors.imageUrl}
                  helperText={errors.imageUrl?.message || 'Optional: URL to product image'}
                />
              </Box>
            </Box>

            <FormControlLabel
              control={
                <Checkbox
                  {...register('active')}
                  defaultChecked
                />
              }
              label="Product is active (visible to customers)"
            />

            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={isSubmitting}
                sx={{ minWidth: 200 }}
              >
                {isSubmitting ? 'Creating Product...' : 'Create Product'}
              </Button>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default CreateProduct;
