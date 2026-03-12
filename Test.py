import sqlite3

conn = sqlite3.connect('user.db')
cursor = conn.cursor()

cursor.execute("select * from Users;")
tables = cursor.fetchall()
print("Tables in DB:", tables)
