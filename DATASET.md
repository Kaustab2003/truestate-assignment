# Dataset Setup Instructions

## ⚠️ Important: Dataset Required

The dataset file `truestate_assignment_dataset.csv` is **not included** in this repository because it exceeds GitHub's 100 MB file size limit (file size: 223 MB).

## 📥 How to Get the Dataset

### Option 1: Download from Source
1. Download the dataset from the assignment provider or shared location
2. Rename it to: `truestate_assignment_dataset.csv`
3. Place it in: `backend/src/data/`

### Option 2: Use Sample Data (for testing)
If you don't have the dataset, create a sample CSV for testing:

```bash
# Navigate to data directory
cd backend/src/data

# Create sample CSV (Windows PowerShell)
@"
Transaction ID,Date,Customer ID,Customer Name,Phone Number,Gender,Age,Customer Region,Customer Type,Product ID,Product Name,Brand,Product Category,Tags,Quantity,Price per Unit,Discount Percentage,Total Amount,Final Amount,Payment Method,Order Status,Delivery Type,Store ID,Store Location,Salesperson ID,Employee Name
1,2023-03-23,CUST-001,John Doe,9876543210,Male,30,North,Loyal,PROD-001,Laptop,TechBrand,Electronics,"gadgets,portable",1,50000,10,50000,45000,UPI,Completed,Express,ST-001,Delhi,EMP-001,Jane Smith
2,2023-03-24,CUST-002,Jane Smith,9876543211,Female,25,South,New,PROD-002,Shirt,FashionCo,Clothing,"casual,cotton",2,1500,5,3000,2850,Card,Completed,Standard,ST-002,Mumbai,EMP-002,Bob Johnson
"@ | Out-File -FilePath "truestate_assignment_dataset.csv" -Encoding UTF8
```

## 📂 Expected File Structure

```
backend/
└── src/
    └── data/
        └── truestate_assignment_dataset.csv  ← Place your file here
```

## ✅ Verify Setup

After placing the dataset file:

1. **Check file exists:**
   ```bash
   # PowerShell
   Test-Path "backend\src\data\truestate_assignment_dataset.csv"
   # Should return: True
   ```

2. **Check file size:**
   ```bash
   # PowerShell
   (Get-Item "backend\src\data\truestate_assignment_dataset.csv").Length / 1MB
   # Should show file size in MB
   ```

3. **Start the backend:**
   ```bash
   cd backend
   npm start
   ```

4. **Look for this message:**
   ```
   Successfully loaded 1000000 sales records
   Backend server running on http://localhost:4000
   ```

## 🔧 Troubleshooting

**Error: "CSV file not found"**
- Verify the file is in `backend/src/data/`
- Check the filename is exactly: `truestate_assignment_dataset.csv`
- Ensure no extra extensions like `.txt` or `.csv.csv`

**Error: "Failed to load CSV"**
- Check file format (UTF-8 encoding)
- Verify CSV headers match expected format (see sample above)
- Check file permissions (file should be readable)

## 🎯 CSV Format Requirements

The CSV must contain these headers:
```
Transaction ID, Date, Customer ID, Customer Name, Phone Number, Gender, Age,
Customer Region, Customer Type, Product ID, Product Name, Brand, Product Category,
Tags, Quantity, Price per Unit, Discount Percentage, Total Amount, Final Amount,
Payment Method, Order Status, Delivery Type, Store ID, Store Location,
Salesperson ID, Employee Name
```

## 💡 Alternative: Use Git LFS (Advanced)

If you want to include the dataset in version control:

1. **Install Git LFS:**
   ```bash
   # Windows (using Chocolatey)
   choco install git-lfs
   
   # Or download from: https://git-lfs.github.com/
   ```

2. **Initialize Git LFS:**
   ```bash
   cd 'C:\Users\Kaustab das\Desktop\truestate-assignment'
   git lfs install
   ```

3. **Track CSV files:**
   ```bash
   git lfs track "*.csv"
   git add .gitattributes
   ```

4. **Add and push:**
   ```bash
   git add backend/src/data/truestate_assignment_dataset.csv
   git commit -m "feat: add dataset with Git LFS"
   git push origin main
   ```

## 📝 Note for Collaborators

When cloning this repository, you'll need to:
1. Clone the repo normally
2. Obtain the dataset separately
3. Place it in `backend/src/data/`
4. Run `npm install` and `npm start`

---

For more information, see the main [README.md](../README.md)
