from api.controllers import Delivery
from types import SimpleNamespace

def test_LotsOfItems():
  #Arrange
  order = [SimpleNamespace(quantity=5) for _ in range(3)]
  delivery_distance = 6
  #Act
  cost = Delivery.calculate(order,delivery_distance)
  #Assert
  assert cost == 7.5

def test_MiddleOfTheRoadItems():
  #Arrange
  order = [SimpleNamespace(quantity=2) for _ in range(3)]
  delivery_distance = 4
  #Act
  cost = Delivery.calculate(order,delivery_distance)
  #Assert
  assert cost == 5

def test_LittleItems():
  #Arrange
    order = [SimpleNamespace(quantity=2) for _ in range(2)]
    delivery_distance = 3
  #Act
    cost = Delivery.calculate(order,delivery_distance)
  #Assert
    assert cost == 3.5
