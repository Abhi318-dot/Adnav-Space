from matplotlib import pyplot as plt
import numpy as np
import pandas as pd
df=pd.read_excel("C:\\Users\\ABHILASH\\OneDrive\\Desktop\\sales.xlsx")
plt.plot(df["month"],df["sales"])
plt.figure(figsize=(10,10))
plt.xticks(size)
plt.show()