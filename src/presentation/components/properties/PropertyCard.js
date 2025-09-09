import React from "react";
import { Card, CardContent, Typography, CardMedia, Box } from "@mui/material";
import ImageIcon from "@mui/icons-material/Image";

export default function PropertyCard({ property }) {
  return (
    <Card sx={{ width: 300, height: 320, display: "flex", flexDirection: "column" }}>
      {property.imageUrl ? (
        <CardMedia
          component="img"
          image={property.imageUrl}
          alt={property.name}
          sx={{
            height: 200,
            width: "100%",
            objectFit: "cover",
          }}
        />
      ) : (
        <Box
          sx={{
            height: 200,
            width: "100%",
            bgcolor: "grey.300",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ImageIcon sx={{ fontSize: 60, color: "grey.600" }} />
        </Box>
      )}
      <CardContent sx={{ flex: 1 }}>
        <Typography variant="h6" gutterBottom noWrap>
          {property.name}
        </Typography>
        <Typography variant="body2" color="textSecondary" noWrap>
          {property.address}
        </Typography>
        <Typography variant="body1" sx={{ fontWeight: "bold", mt: 1 }}>
          ${property.price}
        </Typography>
      </CardContent>
    </Card>
  );
}
