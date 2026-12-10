# Import important libraries
import numpy as np
from scipy.spatial import distance_matrix

# Create the matrices
X = np.array([[1, 2], [2, 1], [2, 2]])
Y = np.array([[5, 0], [1, 2], [2, 0]])

# Display the matrices
print("Matrix X:\n", X)
print("Matrix Y:\n", Y)

# Compute the distance matrix
dist_mat = distance_matrix(X, Y, p=2)

# Display the distance matrix
print("Distance Matrix:\n", dist_mat)