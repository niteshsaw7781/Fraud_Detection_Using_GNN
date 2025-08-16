import mysql.connector
import pandas as pd

def get_database_connection():
    return mysql.connector.connect(
        host='localhost',
        user='root',
        password='Lucky@2005verma',
        database='Fraud'
    )

def fetch_data(query):
    conn = get_database_connection()
    df = pd.read_sql(query, conn)
    conn.close()
    return df
